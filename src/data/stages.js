import discoveryImg from '../assets/images/process/discovery.webp';
import planningImg from '../assets/images/process/planning-design.webp';
import executionImg from '../assets/images/process/execution.webp';
import stylingImg from '../assets/images/process/styling-handover.webp';

export const DESIGN_STAGES = [
  {
    number: '01',
    title: '01 — Discovery & First Sketch',
    desc: 'Client requirements, lifestyle, budget, space and preferences samajhna, phir initial concept aur sketches banana.',
    footer: 'Concept & Brief',
    nodeLabel: 'First Sketch',
    nodeSub: 'Discovery',
    image: discoveryImg,
    imageAlt: 'Floor plan sketches with material and colour swatches during discovery',
    imagePosition: '72% 50%',
  },
  {
    number: '02',
    title: '02 — Planning & Design',
    desc: 'Space planning, furniture layout, material selection, colour palette, lighting aur 3D design final karna.',
    footer: 'Layouts & 3D Views',
    nodeLabel: 'Planning & Design',
    nodeSub: 'Layout & 3D',
    image: planningImg,
    imageAlt: 'Designed living room with fluted timber panels, marble feature wall and floor lamp',
    imagePosition: '68% 50%',
  },
  {
    number: '03',
    title: '03 — Execution & Site Supervision',
    desc: 'Site par actual interior work karwana, carpentry, electrical, painting, installation aur quality check manage karna.',
    footer: 'On-Site Build',
    nodeLabel: 'Execution & Site',
    nodeSub: 'Supervision',
    image: executionImg,
    imageAlt: 'Site supervisor reviewing drawings while carpenters install kitchen cabinetry',
    imagePosition: '44% 50%',
  },
  {
    number: '04',
    title: '04 — Final Styling & Handover',
    desc: 'Final finishing, decor placement, final inspection aur completed interior client ko handover karna.',
    footer: 'Ready to Move',
    nodeLabel: 'Styling & Handover',
    nodeSub: 'Final Inspection',
    image: stylingImg,
    imageAlt: 'Styled living room with vase, books and sheer curtains ready for handover',
    imagePosition: '100% 50%',
  },
];
