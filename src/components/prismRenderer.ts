// The supplied Prism renderer, tuned for yellow reflections.
const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform mat3 uRay;
uniform float uTime;
uniform float uGlow;
uniform float uLight;
out vec4 outColor;

const vec4 PHASE_COS = vec4(1.0, 0.5403023058681398, -0.4161468365471424, -0.9899924966004454);
const vec4 PHASE_SIN = vec4(0.0, 0.8414709848078965, 0.9092974268256817, 0.1411200080598672);
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
const float HEIGHT = 3.5;
const float HALF_BASE = 2.75;

float pyramid(vec3 p) {
  vec3 q = abs(p) / vec3(HALF_BASE, HEIGHT, HALF_BASE);
  return max((q.x + q.y + q.z - 1.0) * HALF_BASE * 0.5773502691896258, -p.y);
}

void main() {
  vec2 f = (gl_FragCoord.xy - 0.5 * uResolution) / (uResolution.y * 0.31);
  f += 0.16 * vec2(
    sin(3.9 * f.y + uTime * 0.52),
    cos(3.3 * f.x - uTime * 0.45)
  );
  vec3 origin = uRay * vec3(f, 0.0);
  vec3 axis = uRay[2];
  float z = 5.0;
  vec4 o = vec4(0.0);
  for (int i = 0; i < 100; i++) {
    vec3 p = origin + axis * z;
    float d = 0.1 + 0.2 * abs(pyramid(p + vec3(0.0, HEIGHT * 0.25, 0.0)));
    z -= d;
    float phase = (p.y + z) * 1.14 + uTime * 0.34;
    vec4 band = sin(phase) * PHASE_COS + cos(phase) * PHASE_SIN + 1.0;
    o += band / d;
  }

  vec4 raw = o * o * uGlow / 1e5;
  // Equivalent to the original exponential mapping, without overflowing at bright peaks.
  vec4 mapped = tanh(raw);
  float luminance = dot(mapped.rgb, LUMA);
  float strength = luminance * mapped.a;

  if (uLight > 0.5) {
    float cover = strength * 0.93;
    vec3 gold = mix(vec3(0.82, 0.59, 0.03), vec3(1.0, 0.88, 0.34), luminance);
    outColor = vec4(gold * cover, cover);
  } else {
    vec3 yellow = mix(vec3(0.77, 0.48, 0.025), vec3(1.0, 0.91, 0.28), luminance);
    outColor = vec4(yellow * strength, mapped.a);
  }
}`

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader
  gl.deleteShader(shader)
  return null
}

function link(gl: WebGL2RenderingContext) {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
  const program = vertex && fragment ? gl.createProgram() : null

  if (program && vertex && fragment) {
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
  }
  if (vertex) gl.deleteShader(vertex)
  if (fragment) gl.deleteShader(fragment)
  if (!program || gl.getProgramParameter(program, gl.LINK_STATUS)) return program

  gl.deleteProgram(program)
  return null
}

export function createPrismRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  })
  if (!gl) return null

  const program = link(gl)
  if (!program) return null
  const vao = gl.createVertexArray()
  if (!vao) {
    gl.deleteProgram(program)
    return null
  }

  const ray = gl.getUniformLocation(program, 'uRay')
  const resolution = gl.getUniformLocation(program, 'uResolution')
  const time = gl.getUniformLocation(program, 'uTime')
  const glow = gl.getUniformLocation(program, 'uGlow')
  const light = gl.getUniformLocation(program, 'uLight')

  return {
    draw(matrix: Float32Array, seconds: number, brightness: number, lightMode: boolean) {
      gl.bindVertexArray(vao)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.useProgram(program)
      gl.uniform2f(resolution, canvas.width, canvas.height)
      gl.uniformMatrix3fv(ray, false, matrix)
      gl.uniform1f(time, seconds)
      gl.uniform1f(glow, brightness)
      gl.uniform1f(light, lightMode ? 1 : 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.deleteVertexArray(vao)
      gl.deleteProgram(program)
    },
  }
}

export function orientPrism(out: Float32Array, yaw: number, pitch: number, roll: number) {
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  const cx = Math.cos(pitch)
  const sx = Math.sin(pitch)
  const cz = Math.cos(roll)
  const sz = Math.sin(roll)

  out[0] = cy * cz + sy * sx * sz
  out[1] = cx * sz
  out[2] = -sy * cz + cy * sx * sz
  out[3] = -cy * sz + sy * sx * cz
  out[4] = cx * cz
  out[5] = sy * sz + cy * sx * cz
  out[6] = sy * cx
  out[7] = -sx
  out[8] = cy * cx
}
