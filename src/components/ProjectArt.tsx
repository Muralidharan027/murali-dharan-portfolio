import { Clapperboard, HardHat, Layers3, Package, Search, TrendingUp } from 'lucide-react'
import type { ProjectId } from '../content'

const illustrations = {
  dgard: Clapperboard,
  bridal: TrendingUp,
  mergex: Search,
  creative: Layers3,
  xlt: HardHat,
  'mic-mac': Package,
}

export function ProjectArt({ projectId }: { projectId: ProjectId }) {
  const Illustration = illustrations[projectId]

  return (
    <span className={`project-art project-art--${projectId}`} aria-hidden="true">
      <Illustration />
    </span>
  )
}
