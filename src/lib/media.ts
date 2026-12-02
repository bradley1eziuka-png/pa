// ───────────────────────────────────────────────────────────────────────────
// Authentic project photography supplied by the owner, optimized to WebP in
// /public/images. Every entry carries intrinsic dimensions (prevents layout
// shift), a responsive srcSet, and alt text that describes only what the
// photo actually shows.
//
// Several photos predate the company's 2022 founding. They are used as
// "selected work" with no dates or project-count claims. Owner confirmation
// of attribution is still required before launch (see docs/media-notes.md).
// ───────────────────────────────────────────────────────────────────────────

export type Photo = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  // CSS object-position used when the photo is cropped into a fixed frame.
  position?: string;
};

function photo(
  name: string,
  widths: number[],
  width: number,
  height: number,
  label: string,
  alt: string,
  position?: string,
): Photo {
  const sorted = [...widths].sort((a, b) => a - b);
  const largest = sorted[sorted.length - 1];
  return {
    src: `/images/${name}-${largest}.webp`,
    srcSet: sorted.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", "),
    width,
    height,
    alt,
    label,
    ...(position ? { position } : {}),
  };
}

export const PHOTOS = {
  porchFloor: photo(
    "porch-green-floor-railings",
    [800, 1323],
    1323,
    992,
    "Porch Floor & Railings",
    "Freshly painted dark green porch floor with turned balusters and railings on a residential front porch",
  ),
  livingRoomBlue: photo(
    "residential-living-room-blue-walls",
    [800, 1323],
    1323,
    992,
    "Living Room",
    "Living room with smooth blue painted walls and a large corner window, with furniture covered in protective plastic",
  ),
  tealBedroom: photo(
    "teal-bedroom-accent-walls",
    [800, 1764],
    1764,
    992,
    "Bedroom Accent Walls",
    "Bedroom with smooth teal painted walls and a white ceiling, with the bed covered in protective plastic",
  ),
  exteriorGreen: photo(
    "exterior-green-siding-trim",
    [800, 1323],
    1323,
    992,
    "Home Exterior",
    "Home exterior with olive-green painted siding and light trim beside a wooded yard in autumn",
  ),
  commercialOffice: photo(
    "commercial-office-walls-trim",
    [800, 1323],
    1323,
    992,
    "Office Interior",
    "Commercial office room with smooth beige walls, blue baseboard and door trim, and carpet flooring",
  ),
  commercialBlueAccent: photo(
    "commercial-blue-accent-wall",
    [480, 744],
    744,
    992,
    "Commercial Accent Wall",
    "Commercial interior with a tall blue accent wall between clean light gray side walls",
  ),
  commercialBlueDoorway: photo(
    "commercial-blue-doorway-trim",
    [480, 744],
    744,
    992,
    "Doorway & Trim",
    "Commercial interior doorway framed by blue painted wall panels, trim, and transom above light gray walls",
  ),
  commercialWindowFrame: photo(
    "commercial-window-frame-trim",
    [800, 1323],
    1323,
    992,
    "Window Frame Detail",
    "Interior window opening with a crisp blue painted frame against a smooth light gray wall",
  ),
  commercialBlackDoor: photo(
    "commercial-black-overhead-door",
    [800, 1323],
    1323,
    992,
    "Overhead & Entry Doors",
    "Black painted overhead door and entry door on a concrete block building",
  ),
  stairwell: photo(
    "stairwell-painted-walls",
    [480, 744],
    744,
    992,
    "Stairwell",
    "Stairwell with smooth warm beige walls, crisp white baseboard trim, and a crystal chandelier",
    "50% 40%",
  ),
  stairwellGlass: photo(
    "stairwell-stained-glass",
    [480, 744],
    744,
    992,
    "Stairwell Walls",
    "Curved stairwell wall painted in a warm tone beside a stained glass window and chandelier",
  ),
  entryDoorsDetail: photo(
    "entry-doors-green-detail",
    [480, 744],
    744,
    992,
    "Detailed Entry Doors",
    "Double entry doors painted olive green with hand-detailed cream, white, and brown panel accents",
  ),
  entryDoorsCloseup: photo(
    "entry-doors-green-closeup",
    [480, 744],
    744,
    992,
    "Door Panel Detail",
    "Close-up of olive-green double doors with precisely painted cream, white, and brown panel borders",
  ),
  orangeDoor: photo(
    "entry-door-glossy-orange",
    [480, 744],
    744,
    992,
    "Exterior Door",
    "Exterior door with a smooth glossy terracotta finish beside a brick wall and a green door frame",
  ),
  garageDoors: photo(
    "garage-doors-white-brick",
    [800, 1323],
    1323,
    992,
    "Garage Doors",
    "Two white garage doors set into a gray painted brick wall above a concrete driveway",
  ),
  bedroomBlue: photo(
    "bedroom-light-blue-walls",
    [800, 1323],
    1323,
    992,
    "Bedroom Walls",
    "Bedroom with smooth light blue painted walls and white door trim, with furniture covered for protection",
  ),
  livingBlueLadder: photo(
    "living-room-blue-walls-ladder",
    [800, 1323],
    1323,
    992,
    "Blue Walls & Trim",
    "Room with freshly painted blue walls and white door trim, with a ladder visible in the next room",
  ),
  windowTrim: photo(
    "window-trim-casing",
    [480, 744],
    744,
    992,
    "Window Trim",
    "Window with crisp white painted casing against a smooth tan wall and a brick building outside",
  ),
  staircase: photo(
    "staircase-painted-collage",
    [480, 558],
    558,
    992,
    "Staircase",
    "Collage of three views of a staircase with white painted risers and railings and natural wood treads",
  ),
  repairBefore: photo(
    "repair-before-damaged-ceiling",
    [480, 558],
    558,
    992,
    "Before",
    "Hallway ceiling and wall corner with damaged, peeling plaster above a white paneled door",
  ),
  repairAfter: photo(
    "repair-after-patched-walls",
    [480, 744],
    744,
    992,
    "After",
    "Same hallway after repair, with patched walls and ceiling beside white paneled doors",
  ),
} satisfies Record<string, Photo>;

export type BeforeAfterPair = {
  title: string;
  caption: string;
  before: Photo;
  after: Photo;
};

// Only pairs verified as the same space (matching doors, railing, framing)
// and ordered by capture date. The "after" shows the repair stage, not a
// repainted finish, so the caption says exactly that.
export const BEFORE_AFTER: BeforeAfterPair[] = [
  {
    title: "Ceiling & Wall Repair",
    caption:
      "A damaged ceiling and wall corner, before and after patching and repair. This is the preparation that comes before primer and paint.",
    before: PHOTOS.repairBefore,
    after: PHOTOS.repairAfter,
  },
];
