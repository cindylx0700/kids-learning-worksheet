export type DotShapeId =
  | 'octopus'
  | 'dragon'
  | 'ship'
  | 'peacock'
  | 'robot'
  | 'balloon'

export interface DotShapeDetail {
  kind: 'circle' | 'ellipse' | 'path'
  cx?: number
  cy?: number
  r?: number
  rx?: number
  ry?: number
  d?: string
  fill?: string
  strokeWidth?: number
}

export interface DotShape {
  id: DotShapeId
  label: string
  /** Intricate multi-feature contour points in 0..1000 x 0..1000 space */
  contour: Array<[number, number]>
  /** Whether to smooth the contour with Catmull-Rom splines */
  smooth: boolean
  closed: boolean
  /** Coloring-book interior & background scene details */
  details: DotShapeDetail[]
}

export const dotShapes: Record<DotShapeId, DotShape> = {
  octopus: {
    id: 'octopus',
    label: 'Deep-Sea Octopus',
    smooth: true,
    closed: true,
    contour: [
      // Bulbous head
      [500, 125], [600, 145], [665, 225], [670, 330], [625, 415],
      // Right upper tentacle curling up
      [710, 395], [805, 365], [875, 405], [875, 470], [815, 490], [775, 455], [815, 435], [755, 445], [670, 475],
      // Right middle tentacle
      [760, 520], [845, 575], [870, 650], [820, 705], [765, 680], [790, 630], [735, 600], [645, 545],
      // Right lower tentacle
      [700, 645], [725, 750], [690, 845], [625, 860], [600, 805], [645, 775], [625, 685], [575, 595],
      // Center-right inner tentacle
      [585, 700], [565, 810], [515, 865], [475, 830], [515, 775], [515, 665],
      // Center-left inner tentacle
      [465, 755], [420, 855], [355, 855], [345, 795], [395, 770], [425, 675], [435, 595],
      // Left lower tentacle
      [365, 665], [300, 750], [215, 775], [165, 730], [200, 675], [250, 695], [315, 615], [375, 540],
      // Left middle tentacle
      [275, 575], [180, 605], [120, 560], [135, 495], [195, 490], [205, 530], [275, 510], [355, 475],
      // Left upper tentacle curling up
      [255, 445], [165, 415], [125, 355], [165, 300], [225, 320], [215, 365], [285, 385], [375, 415],
      // Back up to head
      [330, 330], [335, 225], [400, 145],
    ],
    details: [
      // Big cute eyes
      { kind: 'circle', cx: 435, cy: 315, r: 34 },
      { kind: 'circle', cx: 442, cy: 315, r: 15, fill: '#222' },
      { kind: 'circle', cx: 447, cy: 309, r: 5, fill: '#fff', strokeWidth: 0 },
      { kind: 'circle', cx: 565, cy: 315, r: 34 },
      { kind: 'circle', cx: 558, cy: 315, r: 15, fill: '#222' },
      { kind: 'circle', cx: 563, cy: 309, r: 5, fill: '#fff', strokeWidth: 0 },
      // Smile & head spots
      { kind: 'path', d: 'M 472 385 Q 500 412 528 385', strokeWidth: 3.5 },
      { kind: 'circle', cx: 430, cy: 205, r: 18 },
      { kind: 'circle', cx: 555, cy: 195, r: 22 },
      { kind: 'circle', cx: 615, cy: 250, r: 13 },
      // Rising bubbles
      { kind: 'circle', cx: 765, cy: 235, r: 16 },
      { kind: 'circle', cx: 810, cy: 175, r: 24 },
      { kind: 'circle', cx: 215, cy: 205, r: 18 },
      { kind: 'circle', cx: 175, cy: 145, r: 11 },
    ],
  },
  dragon: {
    id: 'dragon',
    label: 'Friendly Dragon',
    smooth: false,
    closed: true,
    contour: [
      // Head, snout & horns
      [740, 175], [775, 130], [775, 190], [820, 155], [810, 215], [875, 235],
      [895, 275], [855, 310], [785, 315], [745, 355],
      // Chest & front leg with claws
      [735, 455], [755, 555], [735, 655], [765, 765], [790, 795], [745, 795],
      [735, 775], [720, 795], [685, 795], [670, 720], [645, 655],
      // Belly & back leg with claws
      [545, 665], [475, 660], [495, 765], [520, 795], [475, 795], [460, 775],
      [445, 795], [410, 795], [405, 715], [385, 645],
      // Curled tail with spade tip
      [300, 655], [210, 645], [140, 595], [125, 515], [175, 465], [150, 425],
      [215, 425], [210, 480], [180, 520], [205, 575], [285, 595], [355, 570],
      // Scalloped bat-like wing!
      [310, 495], [260, 395], [275, 285], [355, 235], [435, 275], [485, 345],
      [445, 395], [495, 435], [455, 480], [520, 495],
      // Spiked back & neck ridge
      [555, 460], [575, 420], [600, 445], [620, 395], [645, 415], [655, 355],
      [680, 370], [685, 305], [710, 315], [710, 245],
    ],
    details: [
      // Eye, nostril & smile
      { kind: 'circle', cx: 805, cy: 252, r: 11, fill: '#222' },
      { kind: 'circle', cx: 809, cy: 248, r: 3.5, fill: '#fff', strokeWidth: 0 },
      { kind: 'circle', cx: 868, cy: 256, r: 4, fill: '#222' },
      { kind: 'path', d: 'M 815 292 Q 845 298 872 282', strokeWidth: 3 },
      // Wing ribs
      { kind: 'path', d: 'M 355 235 Q 405 355 455 480', strokeWidth: 2.5 },
      { kind: 'path', d: 'M 275 285 Q 365 385 445 485', strokeWidth: 2.5 },
      // Belly scales
      { kind: 'path', d: 'M 515 655 Q 535 615 575 610 M 565 655 Q 585 615 625 610 M 615 650 Q 635 610 675 605', strokeWidth: 2.5 },
      // Little fire puff
      { kind: 'path', d: 'M 910 275 Q 945 255 935 285 Q 965 285 940 310 Q 920 315 910 295', strokeWidth: 2.5 },
    ],
  },
  ship: {
    id: 'ship',
    label: 'Adventure Ship',
    smooth: false,
    closed: true,
    contour: [
      // Main mast & waving top flag
      [500, 120], [585, 138], [555, 160], [585, 182], [500, 195],
      // Top sail
      [500, 225], [605, 245], [635, 315], [615, 365], [500, 355],
      // Main billowing sail
      [500, 385], [685, 405], [735, 495], [695, 575], [500, 560],
      // Right deck & bowsprit
      [500, 610], [695, 610], [745, 580], [875, 535], [865, 560], [775, 615],
      [815, 650], [765, 755], [685, 795],
      // Ocean wave keel
      [610, 775], [535, 800], [460, 775], [385, 800], [310, 775],
      // Stern castle & left hull
      [235, 755], [185, 645], [155, 585], [225, 585], [245, 610], [345, 610],
      // Left sails
      [345, 565], [245, 550], [220, 485], [255, 420], [345, 405],
      [345, 360], [275, 350], [260, 295], [295, 250], [365, 235],
      // Back to main mast
      [475, 225], [475, 120],
    ],
    details: [
      // Portholes on hull
      { kind: 'circle', cx: 345, cy: 690, r: 22 },
      { kind: 'circle', cx: 450, cy: 690, r: 22 },
      { kind: 'circle', cx: 555, cy: 690, r: 22 },
      { kind: 'circle', cx: 660, cy: 690, r: 22 },
      // Deck rail & mast lines
      { kind: 'path', d: 'M 210 645 L 795 645', strokeWidth: 3 },
      { kind: 'path', d: 'M 488 195 L 488 610', strokeWidth: 3 },
      // Sun & seagulls
      { kind: 'circle', cx: 185, cy: 190, r: 42 },
      { kind: 'path', d: 'M 745 225 Q 765 205 785 225 Q 805 205 825 225', strokeWidth: 3 },
      { kind: 'path', d: 'M 795 285 Q 810 270 825 285 Q 840 270 855 285', strokeWidth: 2.5 },
      // Extra ocean wave below
      { kind: 'path', d: 'M 115 845 Q 190 815 265 845 Q 340 875 415 845 Q 490 815 565 845 Q 640 875 715 845 Q 790 815 885 845', strokeWidth: 3 },
    ],
  },
  peacock: {
    id: 'peacock',
    label: 'Royal Peacock',
    smooth: true,
    closed: true,
    contour: [
      // Top center feather
      [500, 120], [545, 165], [535, 255], [565, 240],
      // Upper-right feather 1
      [635, 150], [680, 195], [645, 290], [685, 285],
      // Upper-right feather 2
      [765, 245], [790, 305], [725, 385], [765, 395],
      // Right feather 3
      [845, 395], [855, 465], [765, 515], [795, 540],
      // Lower-right feather 4
      [845, 580], [820, 645], [715, 640], [625, 620],
      // Right body & feet
      [575, 690], [555, 765], [585, 810], [545, 810], [535, 785], [515, 810],
      [500, 745],
      // Left foot & body
      [485, 810], [465, 785], [455, 810], [415, 810], [445, 765], [425, 690],
      [375, 620],
      // Lower-left feather 4
      [285, 640], [180, 645], [155, 580], [205, 540],
      // Left feather 3
      [235, 515], [145, 465], [155, 395], [235, 395],
      // Upper-left feather 2
      [275, 385], [210, 305], [235, 245], [315, 285],
      // Upper-left feather 1
      [355, 290], [320, 195], [365, 150], [435, 240], [465, 255], [455, 165],
    ],
    details: [
      // Peacock head, neck & body in center
      { kind: 'ellipse', cx: 500, cy: 610, rx: 68, ry: 95 },
      { kind: 'circle', cx: 500, cy: 465, r: 38 },
      { kind: 'path', d: 'M 485 478 L 515 478 L 500 508 Z', strokeWidth: 3 },
      { kind: 'circle', cx: 486, cy: 458, r: 6, fill: '#222' },
      { kind: 'circle', cx: 514, cy: 458, r: 6, fill: '#222' },
      // Crown plumes
      { kind: 'path', d: 'M 490 428 L 478 395 M 500 426 L 500 388 M 510 428 L 522 395', strokeWidth: 2.5 },
      { kind: 'circle', cx: 478, cy: 392, r: 6, fill: '#222' },
      { kind: 'circle', cx: 500, cy: 385, r: 6, fill: '#222' },
      { kind: 'circle', cx: 522, cy: 392, r: 6, fill: '#222' },
      // Feather eye-spots
      { kind: 'circle', cx: 500, cy: 195, r: 22 },
      { kind: 'circle', cx: 635, cy: 225, r: 22 },
      { kind: 'circle', cx: 740, cy: 315, r: 22 },
      { kind: 'circle', cx: 790, cy: 455, r: 22 },
      { kind: 'circle', cx: 775, cy: 595, r: 20 },
      { kind: 'circle', cx: 365, cy: 225, r: 22 },
      { kind: 'circle', cx: 260, cy: 315, r: 22 },
      { kind: 'circle', cx: 210, cy: 455, r: 22 },
      { kind: 'circle', cx: 225, cy: 595, r: 20 },
    ],
  },
  robot: {
    id: 'robot',
    label: 'Space Robot',
    smooth: false,
    closed: true,
    contour: [
      // Antenna & head
      [485, 130], [515, 130], [515, 200], [620, 200], [620, 255], [655, 255],
      [655, 315], [620, 315], [620, 370], [545, 370], [545, 405],
      // Right shoulder, zig-zag arm & pincer claw
      [675, 405], [735, 445], [775, 415], [815, 465], [860, 440], [875, 495],
      [830, 515], [845, 555], [790, 540], [765, 495], [715, 515], [675, 485],
      // Torso right
      [675, 650], [605, 650],
      // Right leg & rocket boot
      [605, 765], [655, 785], [665, 840], [525, 840], [525, 765], [525, 650],
      // Left leg & rocket boot
      [475, 650], [475, 765], [475, 840], [335, 840], [345, 785], [395, 765],
      [395, 650], [325, 650],
      // Left torso, zig-zag arm & pincer claw
      [325, 485], [285, 515], [235, 495], [210, 540], [155, 555], [170, 515],
      [125, 495], [140, 440], [185, 465], [225, 415], [265, 445], [325, 405],
      // Neck & left head
      [455, 405], [455, 370], [380, 370], [380, 315], [345, 315], [345, 255],
      [380, 255], [380, 200], [485, 200],
    ],
    details: [
      // Eyes & digital mouth
      { kind: 'circle', cx: 445, cy: 270, r: 24 },
      { kind: 'circle', cx: 445, cy: 270, r: 10, fill: '#222' },
      { kind: 'circle', cx: 555, cy: 270, r: 24 },
      { kind: 'circle', cx: 555, cy: 270, r: 10, fill: '#222' },
      { kind: 'path', d: 'M 435 325 L 565 325 L 565 348 L 435 348 Z M 468 325 L 468 348 M 500 325 L 500 348 M 532 325 L 532 348', strokeWidth: 2.5 },
      // Chest control panel
      { kind: 'path', d: 'M 380 450 L 620 450 L 620 595 L 380 595 Z', strokeWidth: 3 },
      { kind: 'circle', cx: 440, cy: 505, r: 22 },
      { kind: 'circle', cx: 520, cy: 505, r: 14 },
      { kind: 'circle', cx: 575, cy: 505, r: 14 },
      { kind: 'path', d: 'M 415 555 L 585 555', strokeWidth: 3 },
      // Antenna star spark
      { kind: 'circle', cx: 500, cy: 118, r: 18 },
    ],
  },
  balloon: {
    id: 'balloon',
    label: 'Hot Air Balloon',
    smooth: true,
    closed: true,
    contour: [
      // Scalloped balloon dome
      [500, 125], [575, 130], [645, 165], [705, 225], [740, 305], [740, 395],
      [705, 475], [645, 545], [595, 600], [575, 635],
      // Right rope & basket
      [555, 685], [585, 695], [575, 815], [500, 825], [425, 815], [415, 695],
      [445, 685],
      // Left rope & dome
      [425, 635], [405, 600], [355, 545], [295, 475], [260, 395], [260, 305],
      [295, 225], [355, 165], [425, 130],
    ],
    details: [
      // Balloon vertical ribs & zig-zag decorative band
      { kind: 'path', d: 'M 500 125 L 500 635', strokeWidth: 2.5 },
      { kind: 'path', d: 'M 500 125 Q 375 340 445 635', strokeWidth: 2.5 },
      { kind: 'path', d: 'M 500 125 Q 625 340 555 635', strokeWidth: 2.5 },
      { kind: 'path', d: 'M 265 365 L 330 325 L 395 365 L 450 325 L 500 365 L 550 325 L 605 365 L 670 325 L 735 365', strokeWidth: 3 },
      // Basket weave lines
      { kind: 'path', d: 'M 422 735 L 578 735 M 425 775 L 575 775 M 465 695 L 465 818 M 535 695 L 535 818', strokeWidth: 2.5 },
      // Fluffy clouds left & right
      { kind: 'path', d: 'M 110 265 Q 95 230 130 220 Q 150 185 190 205 Q 225 195 235 235 Q 260 250 232 272 Z', strokeWidth: 2.5 },
      { kind: 'path', d: 'M 755 565 Q 740 530 775 520 Q 795 485 835 505 Q 870 495 880 535 Q 905 550 877 572 Z', strokeWidth: 2.5 },
      // Birds
      { kind: 'path', d: 'M 785 215 Q 805 195 825 215 Q 845 195 865 215', strokeWidth: 2.5 },
    ],
  },
}
