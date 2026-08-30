export type TourStop = {
  id: string;
  number: number;
  shortName: string;
  address: string;
  city: string;
  price: string;
  status: string;
  timing: string;
  timingNote: string;
  drive: string;
  commute: string;
  listingUrl: string;
  appleMaps: string;
  googleMaps: string;
  photos: string[];
  photoAlts: string[];
  facts: { label: string; value: string; tone?: "good" | "warn" }[];
  fit: string[];
  concerns: string[];
  watch: string;
  decideFirst: string;
  questions: { question: string; why: string }[];
  inspect: string[];
};

const maps = (address: string) => ({
  appleMaps: `https://maps.apple.com/?daddr=${encodeURIComponent(address)}`,
  googleMaps: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`,
});

export const tourStops: TourStop[] = [
  {
    id: "donner",
    number: 1,
    shortName: "Donner",
    address: "1620 E Donner Dr",
    city: "Tempe, AZ 85282",
    price: "$315,000",
    status: "Active · first stop confirmed",
    timing: "2:15–3:00 PM",
    timingNote: "Hard exit at 3:00 — owner returns",
    drive: "~14 min from home · leave by 1:40",
    commute: "~2 min off-peak to work",
    listingUrl: "https://www.zillow.com/homedetails/1620-E-Donner-Dr-Tempe-AZ-85282/7593879_zpid/",
    ...maps("1620 E Donner Dr, Tempe, AZ 85282"),
    photos: [
      "https://photos.zillowstatic.com/fp/dfe8119a250cc3e2836c2b01dc110c24-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/a6d83a78f03bd960bf58f2df92458598-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/d1955abd3af4dad200301374378afb35-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/dbdd36dba19943f52826a07067330c88-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/3715447b34cb97da6af4c1c923f128dc-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/a15d97e22bf5f73ed7f061781d4c4dde-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/3a198aaf034aefdf6abc9956cf435fba-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/e52853d88526202323cd58541edce805-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/b442f7622b6148ea7974747b140d5167-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/600eb8167fa44fa38a8d6ff6f15725f8-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/fc905a78ca39e5ad252a7cffb4b2fd6b-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/db27b9c66717c1e666315d34bb7f7e2e-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/c3838bdb723bc28d4388217743a9dc5f-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/0eb9b2dc6b0889098b6a8fb95edf9f12-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/721777fe3dd7875cb0175c39ea7e157c-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/303e07a8024e43ef8191d4c198aa5c7e-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/ac94f610932cdaa87d0f6fbc3cf01abb-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/6a8e967392d0c6b65547dd48ca779f91-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/262374155d3dfd165d0c524dfbbf993b-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/3d8f9536556b55ac42aa12c90518d9dc-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/59362f00ded60b5389cc27504bb0d6b1-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/fab7c716ad4792404c3289b421f9287a-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/84bbb84f26077c6480c39a2f526a5b23-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/9e861ad26f34cc9f560d8a875c9dced4-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/c729bb2eb89b9c7bbbf843e805206dbb-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/809aba2d222a5448413727845952089d-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/6e904585fe0e9e74c1def5c51043c263-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/9e0139ad84cdae9edd5e145136004096-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/efa5c42ccf4fabd6ed9f6f2f63abb679-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/6f4c94abc0f3f2190981ded3787d3677-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/aff1ec67d4466a5fea5e9968931111a4-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/158e5ff95c78ed376f4e25f372d5fe41-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/ddb666337969ef4c7b0bb367829ae0f0-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/2df0967ce986988bb6e117d618290600-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/b62b2d739467f00fea27dd4d6167b476-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/399842ae97fc1854f8b7afacd10de0d5-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/e9c56736939473880bedef6a9783ff1b-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/518cd0a0d7c9e5afda9ea7db1ed13b6b-uncropped_scaled_within_1536_1152.jpg",
    ],
    photoAlts: [
      "Front exterior and landscaped green space at 1620 E Donner Drive",
      "Private fenced backyard and raised garden area at 1620 E Donner Drive",
      "Dining area and open kitchen at 1620 E Donner Drive",
      "Updated kitchen at 1620 E Donner Drive",
    ],
    facts: [
      { label: "Layout", value: "2 bd · 2 ba · 1,260 sf", tone: "good" },
      { label: "Shape", value: "Single-level end unit", tone: "good" },
      { label: "HOA", value: "$240/mo", tone: "warn" },
      { label: "Parking", value: "Carport behind unit" },
      { label: "Laundry", value: "In-unit · side-by-side", tone: "good" },
      { label: "Outdoor", value: "Fenced yard · patio · dog door", tone: "good" },
      { label: "HOA scope", value: "Water · sewer · trash · roof/exterior" },
    ],
    fit: ["Best dog yard", "Shortest commute", "Side-by-side laundry"],
    concerns: ["HOA reserve health", "Older major systems"],
    watch: "The low HOA covers major exterior items on paper. That makes reserves, roof funding and assessment history the first diligence item—not a footnote.",
    decideFirst: "Is the yard genuinely private and is the HOA financially healthy enough to make this feel low-maintenance?",
    questions: [
      {
        question: "Can we review the reserve study, budget, minutes and assessment history?",
        why: "At $240/month with roof and exterior responsibilities, thin reserves could turn the low fee into a future bill.",
      },
      {
        question: "How old are the HVAC, water heater, supply lines and panel?",
        why: "The finishes are updated; the costly systems determine the real move-in risk.",
      },
      {
        question: "Are the yard, garden and patio exclusive—and dog changes allowed?",
        why: "Confirm boundary, maintenance and pet/fence rules before treating the yard as private space.",
      },
      {
        question: "Is the dog door approved, weather-tight and problem-free?",
        why: "It is useful for the goldendoodle, but only if it is permitted and weather-tight.",
      },
      {
        question: "Why the $5,000 credit—did prior inspections flag anything?",
        why: "A credit can be normal negotiation—or a signal to inspect a specific system more closely.",
      },
      {
        question: "Are both carports assigned, and where do guests park?",
        why: "Two spaces are only useful if the assignment and enforcement are clear.",
      },
    ],
    inspect: [
      "Do the backyard first; check overlooking windows and afternoon shade.",
      "Photograph HVAC, water heater and electrical-panel labels.",
      "Run both showers and look under sinks for stains or slow drains.",
      "Confirm side-by-side washer/dryer condition, vent route and whether they convey.",
      "Note which blue rooms actually need paint and whether walls show patching or moisture.",
    ],
  },
  {
    id: "kirkland",
    number: 2,
    shortName: "Kirkland",
    address: "2129 E Kirkland Ln #1",
    city: "Tempe, AZ 85281",
    price: "$329,900",
    status: "Active · route confirmed · time estimated",
    timing: "~3:10–3:35 PM",
    timingNote: "Agent order confirmed; exact slot not stated",
    drive: "~8 min / 4.6 mi from Donner",
    commute: "~7 min off-peak to work",
    listingUrl: "https://www.zillow.com/homedetails/2129-E-Kirkland-Ln-APT-1-Tempe-AZ-85281/7586232_zpid/",
    ...maps("2129 E Kirkland Ln Unit 1, Tempe, AZ 85281"),
    photos: [
      "https://photos.zillowstatic.com/fp/5819e67bd77f93d64c64330af4cce4d0-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/f2ec11b8b429c847bd3fd44bb0f34228-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/d88001e201725adf829d048775dc9c34-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/14cc5957ea9effc32107cd1bf37bd53b-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/2147f1bba3e107a4a22891be5fd9944e-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/23078e7bfb6d8f58d8f28952ead5996d-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/82839712b52995d02dd9f3c61576c7dc-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/580c567c854ecd895b99718b69f00189-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/d72641c87c3296860fde65349f997c0a-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/b59902d66bde894467a027b4a725f8a7-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/0ecbff44cb9cb59f9eb1d3e780f0528f-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/defc18b1e91740a0f28ac9ba8ad01a6c-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/a4d6b4ab380dc40acd9101fb7503d22b-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/18a895ddc6857ddc27358b949fb5e6c1-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/c1fff48029302d6b61d15c23332c9160-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/f1887cc69ccc58b7b378688c96e83b33-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/776303dce531d9b49e776480482faabe-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/774d051d98da21d8fe79cd5c38a4bf92-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/aab8e3653b43a88b8757ca58d40f0e6e-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/3f60381ef8527638bf19c4fa6d30acb6-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/e76859574116447148126d48ed5bc3c8-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/94b371df837b16689d62e39df3d92f85-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/27e70f57b8f7dac1533c4e70740b4e21-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/823d5c929e242b0d97163267e90294bc-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/3f19f80a25a5d5184cbdd3b52ddeb8db-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/f0f5899fc4624fe535eebc88ab5a2ea2-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/7db5779dae3e6feab98ee058a79e7a3f-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/cdf97be1bbcc61f62e788a48439a0db1-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/34ff5fe01ec703d53630afed4c780985-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/d0b1ba1bfafc12f6382d4962a6230459-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/1d5ef9420e2590d159b5c6402ee1186b-uncropped_scaled_within_1536_1152.jpg",
    ],
    photoAlts: [
      "Front exterior of the Kirkland Lane townhouse",
      "Side and patio exterior of the Kirkland Lane townhouse",
      "Living room at the Kirkland Lane townhouse",
      "University Ranch neighborhood entrance",
    ],
    facts: [
      { label: "Layout", value: "3 bd · 2 ba · 1,036 sf", tone: "good" },
      { label: "Shape", value: "Single-level · built 1984", tone: "good" },
      { label: "HOA", value: "$281/mo", tone: "warn" },
      { label: "Parking", value: "2 assigned carports" },
      { label: "Laundry", value: "Side-by-side near kitchen", tone: "good" },
      { label: "Market", value: "~224 days · $13K cut", tone: "warn" },
      { label: "Kitchen", value: "Small fridge · laminate · pantry" },
      { label: "HOA scope", value: "Roof · insurance · water · exterior" },
    ],
    fit: ["3 real bedrooms", "Single-level", "Shaded patio"],
    concerns: ["Long market time", "Near-ASU tenant mix"],
    watch: "This is the long-market listing near ASU. Separate a genuine value opportunity from a condition, HOA, financing or student-rental problem.",
    decideFirst: "Why has it sat for roughly seven months, and would University Ranch feel calm enough on evenings and weekends?",
    questions: [
      {
        question: "What specifically explains the long market time?",
        why: "A precise answer is more useful than ‘the market is slow’ and can expose the real negotiation issue.",
      },
      {
        question: "What are the full special-financing terms and eligibility?",
        why: "Kathy’s email says special financing is available but gives no terms; the headline only matters after fees and eligibility are clear.",
      },
      {
        question: "How much is tenant-occupied, and what rental limits apply?",
        why: "Near-ASU occupancy and turnover can affect noise, resale and condo financing.",
      },
      {
        question: "Any assessments, insurance increases, litigation or reserve shortfalls?",
        why: "Those items affect both the monthly cap and whether the property is financeable as a condo/townhome.",
      },
      {
        question: "How old are the HVAC, water heater, drains and panel?",
        why: "A cosmetic update does not answer the expensive-system question.",
      },
      {
        question: "What type is the fireplace, and who maintains it?",
        why: "The source description is uncertain; verify both safety and HOA responsibility.",
      },
      {
        question: "Are the patio and carports assigned—and what are the dog rules?",
        why: "Confirm the everyday-use features in writing, not just from the listing.",
      },
    ],
    inspect: [
      "Turn HVAC off for one quiet minute; listen for neighbors and nearby activity.",
      "Look for patched stucco, slab cracks and water staining at patio doors.",
      "Open every closet—the third bedroom is valuable only if storage still works.",
      "Test kitchen circulation with the fridge and pantry doors open; note counter depth and cabinet wear.",
      "Drive one loop through guest parking and note unit mix and upkeep.",
    ],
  },
  {
    id: "hayden",
    number: 3,
    shortName: "Hayden",
    address: "3500 N Hayden Rd #503",
    city: "Scottsdale, AZ 85251",
    price: "$324,900",
    status: "Active · final stop · time estimated",
    timing: "~3:50–4:20 PM",
    timingNote: "Allow time to find Unit 503 and its carport",
    drive: "~11 min / 6.3 mi from Kirkland",
    commute: "~13 min off-peak to work",
    listingUrl: "https://www.zillow.com/homedetails/3500-N-Hayden-Rd-APT-503-Scottsdale-AZ-85251/72291763_zpid/",
    ...maps("3500 N Hayden Rd Unit 503, Scottsdale, AZ 85251"),
    photos: [
      "https://photos.zillowstatic.com/fp/3ccc3d22863806320a0795a781c8d773-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/8bd1c1f3c49994ef5236c2ef72bacf83-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/783978ceca091aa13bc79092bce78137-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/0b8eacecb7213c9934f280037fd56684-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/0a56fce3fd29f98cf5d17ca92975a604-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/cce371009c950027076f3a5c7adfe6c9-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/c72b729e29b26ac58c6eb9345a9e2ba4-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/0872c69060c5d5f06bbb88bd75894d94-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/0bb82da909723bec98ee0b849fe5d655-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/b876f1acf0cc770d30f1e562c3de5a2d-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/d9f982acdff8c13e7639b45e8a3edae0-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/9eab6a7743cec84388be5ef89adb31b2-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/57d6cab0ded4ed12cd0b308f673b5d17-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/4ac124dc54c22e340b23f9a0c9904853-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/5fb1505df6e2bea4a238ecaf4cfd0676-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/82b820d7d2efdcea022a8ffcdc94db72-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/a364c0e125f5d2cbc9dbba1f7c22b925-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/6a9ff64b6dd2437a2b0955799c250c25-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/46e0e6a73ee0e4ac097cade414f16e62-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/afc83d8168bbdd6fb10530f321db3a1d-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/a46c76eb8c5aa158669d2b1b5f21a766-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/3866ed84516d5dc90c0759c0ed31f3e5-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/d24f4da51efb47f6c4daeac07d501f5a-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/dca07161c558806a4b75622744b528c0-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/63fd114042563732a8d9ec986e3c5e2c-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/e51b9c80ef76ff32b874a46d449c5fd0-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/40cba835a939ae9e0165284b129bce4a-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/38db98b09050ec0fffda85229eae3f7a-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/e43c659e02beecae11a9d3116de7011d-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/d9234b109587eead2b8772737d9a8390-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/eeb9883069122da1987df9629b84b7ba-uncropped_scaled_within_1536_1152.jpg",
      "https://photos.zillowstatic.com/fp/a1a3ad6e12f5d73da6b92efbe453cf43-uncropped_scaled_within_1536_1152.jpg",
    ],
    photoAlts: [
      "Landscaped courtyard and fountain at 3500 North Hayden Road",
      "Remodeled kitchen at Unit 503",
      "Living room at Unit 503",
      "Dining area and built-in storage at Unit 503",
    ],
    facts: [
      { label: "Layout", value: "2 bd · 2 ba · 955 sf" },
      { label: "Shape", value: "Single-story interior unit", tone: "good" },
      { label: "HOA", value: "$480/mo · water noted", tone: "warn" },
      { label: "Parking", value: "1 assigned carport" },
      { label: "Laundry", value: "New stacked W/D", tone: "good" },
      { label: "Finish", value: "Quartz + remodeled baths", tone: "good" },
      { label: "Fireplace", value: "Electric" },
      { label: "HOA scope", value: "Water noted · verify everything else", tone: "warn" },
    ],
    fit: ["Best interior finish", "No interior stairs", "Interior location"],
    concerns: ["$480 monthly HOA", "Least private outdoors"],
    watch: "The design is the easy yes. The $480 HOA, Old Town-adjacent noise/tenant mix and whether the new laundry was properly installed are the real decision points.",
    decideFirst: "Does the quiet, polished interior justify the highest HOA and the least private outdoor space?",
    questions: [
      {
        question: "What does the $480 HOA cover, and can we review its records?",
        why: "It is the largest monthly swing in the tour and leaves little room under the lender’s all-in cap.",
      },
      {
        question: "What is excluded from HOA coverage and insured separately?",
        why: "The scope is unclear, and a high fee plus owner-paid building items could break the monthly fit.",
      },
      {
        question: "How many units are rentals, and what lease limits apply?",
        why: "Old Town access can be a benefit or a weekend-noise and financing issue.",
      },
      {
        question: "Was the stacked laundry permitted, vented and professionally installed?",
        why: "A new appliance is only a win if drainage, power and venting are correct.",
      },
      {
        question: "How old are the HVAC, water heater, plumbing and panel?",
        why: "The remodel can distract from the systems that drive near-term cost.",
      },
      {
        question: "Is a 35-lb dog allowed, and where is the practical walk route?",
        why: "Published pet rules were not found; the landscaped grounds need to work in summer heat.",
      },
      {
        question: "Is carport 503 assigned, and how is weekend guest parking?",
        why: "Test the complex as it actually functions, not just during a quiet Sunday showing.",
      },
    ],
    inspect: [
      "Pause with HVAC off; listen for pool, parking-lot and neighbor noise.",
      "Check cabinet depth, laundry clearance and usable storage—not just finish quality.",
      "Open the stackable laundry closet and inspect drain pan, venting, shutoffs and hallway clearance.",
      "Find the exact carport and the shortest shaded path to the unit.",
      "Photograph system labels and any remodel permits the agent can show.",
    ],
  },
];

export const quickQuestions = [
  "What did you notice in the disclosures or HOA documents that is not obvious from the listing?",
  "Has the seller had offers, and what kept those from turning into a contract?",
  "If inspection found one meaningful issue, what would you expect it to be here?",
  "Would you ask for a repair, a credit, or a price change on this property—and why?",
  "Is there anything about this HOA or project that could complicate conventional financing or insurance?",
  "What is the strongest recent comparable, and where does this unit deserve a discount or premium?",
];

export const checklistGroups = [
  {
    title: "Before 1:40 PM",
    items: [
      "Water bottle, sunglasses and phone charger",
      "Text Gwen if departure slips past 1:40",
      "Open first-stop navigation before leaving",
      "Keep questions open; do not hunt through listing tabs",
    ],
  },
  {
    title: "At every stop",
    items: [
      "Photograph HVAC, water-heater and panel labels",
      "Run water and look under every sink",
      "Stand quietly for 60 seconds with HVAC off",
      "Confirm laundry setup and what conveys",
      "Locate assigned parking and guest parking",
      "Ask for HOA docs, reserves and assessments",
    ],
  },
  {
    title: "Before driving away",
    items: [
      "Record one dealbreaker and one best feature",
      "Photograph street, neighbors and backyard outlook",
      "Ask what follow-up document Gwen can obtain",
      "Rate dog walk, shade and neighborhood feel",
    ],
  },
];

export const agent = {
  name: "Gwen Anastassatos",
  phone: "602-430-7955",
};
