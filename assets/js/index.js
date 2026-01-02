// WRITE YOUR JS CODE HERE

var apodImage = document.getElementById("apod-image");
var apodTitle = document.getElementById("apod-title");
var apodDateDetail = document.getElementById("apod-date-detail");
var apodExplanation = document.getElementById("apod-explanation");
var apodDateInfo = document.getElementById("apod-date-info");
var apodMediaType = document.getElementById("apod-media-type");
var showLaunchesBtn = document.getElementById("show-launches");
var launchesSection = document.getElementById("launches");
var planetsSection = document.getElementById("planets");
var showPlantsBtn = document.getElementById("show-plants");
var todayInSpaceSection = document.getElementById("today-in-space");
var showTodayInSpaceBtn = document.getElementById("show-today-in-space");
var apodLoading = document.getElementById("apod-loading");
var apodImage = document.getElementById("apod-image");
var todayDate = formatDateYMD();
var launches = [];
var plants = [];
async function getDailyImage(today) {
    apodImage.classList.add("hidden");
    apodLoading.classList.remove("hidden");
  try {
    let response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=Z5nkparean4nK76hedVkZMVxxpKn1E3BiD9j7ODS&date=${today}`
    );
    let data = await response.json();
    apodImage.classList.remove("hidden");
    apodLoading.classList.add("hidden");
    displayDailyImageDetails(data);
  } catch (error) {}
}

function displayDailyImageDetails(details) {
  apodImage.src = details.hdurl;
  apodTitle.innerHTML = details.title;
  apodDateDetail.innerHTML = formatDate(details.date);
  apodExplanation.innerHTML = details.explanation;
  apodDateInfo.innerHTML = formatDate(details.date);
  apodMediaType.innerHTML = details.media_type;
}

function formatDate(dateVal) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateVal));
}

async function getspaceDevsLaunches() {
  try {
    let response = await fetch(
      "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
    );
    let data = await response.json();
    launches = data.results;
    console.log(launches);
    displayLaunches();
  } catch (error) {
    console.log(error);
  }
}

function formatDateYMD() {
  var d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  var today = d.toISOString().slice(0, 10);
  return today;
}

function getDateOnly(dateTimeVal) {
  return dateTimeVal.split("T")[0];
}

function getTimeOnly(dateTimeVal) {
  return dateTimeVal.split("T")[1].slice(0, 5);
}

getDailyImage(todayDate);

showTodayInSpaceBtn.addEventListener("click", function () {
 todayInSpaceSection.classList.remove("hidden");
 planetsSection.classList.add("hidden");
 launchesSection.classList.add("hidden");
});

showLaunchesBtn.addEventListener("click", function () {
  getspaceDevsLaunches();
  launchesSection.classList.remove("hidden");
   planetsSection.classList.add("hidden");
   todayInSpaceSection.classList.add("hidden");
});

var planetsSection = document.getElementById("planets");
var showPlantsBtn = document.getElementById("show-plants");

showPlantsBtn.addEventListener("click", function () {
  document.getElementById("planet-comparison-tbody").innerHTML = "";
  getPlants();
  planetsSection.classList.remove("hidden");
  todayInSpaceSection.classList.add("hidden");
  launchesSection.classList.add("hidden");
});

function displayLaunches() {
  var cartona = "";
  for (var i = 0; i < launches.length; i++) {
    var startDate = getDateOnly(launches[i].window_start);
    var formattedStartDate = formatDate(startDate);
    var startTime = getTimeOnly(launches[i].window_start);
    var imageScrc = "./assets/images/launch-placeholder.png";
    if (launches[i].image && launches[i].image.thumbnail_url) {
      imageScrc = launches[i].image.thumbnail_url;
    }
    cartona += `<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
              <img src="${imageScrc}" alt="" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onerror="this.onerror=null;">
                
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    Go
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                   ${launches[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    SpaceX
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedStartDate}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${startTime} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launches[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${launches[i].pad.location.country.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;
  }
  document.getElementById("launches-grid").innerHTML = cartona;
}

async function getPlants() {
  try {
    let response = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets"
    );
    let data = await response.json();
    plants = data.bodies;
    displayPlants();
    displayPlanentComparison();
  } catch (error) {
    console.log(error);
  }
}
function getPlantImage(plantName) {
  var src = "";
  switch (plantName) {
    case "neptune":
      src = "./assets/images/neptune.png";
      break;
    case "mercure":
      src = "./assets/images/mercury.png";
      break;
    case "saturne":
      src = "./assets/images/saturn.png";
      break;
    case "uranus":
      src = "./assets/images/uranus.png";
      break;
    case "venus":
      src = "./assets/images/venus.png";
      break;
    case "earth":
      src = "./assets/images/earth.png";
      break;
    case "jupiter":
      src = "./assets/images/jupiter.png";
      break;

    case "mars":
      src = "./assets/images/mars.png";
      break;

    case "terre":
      src = "./assets/images/earth.png";
      break;

    default:
      src = "";
  }
  return src;
}

function displayPlants() {
  var cartona = "";
  for (var i = 0; i < plants.length; i++) {
    cartona += `
       <div
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="${plants[i].id}" plant-index="${i}"
              style="--planet-color: #eab308"
              onmouseover="this.style.borderColor='#eab30880'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${getPlantImage(plants[i].id)}"
                  alt="${plants[i].englishName}"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">${
                plants[i].englishName
              }</h4>
              <p class="text-xs text-slate-400 text-center">0.39 AU</p>
            </div>`;
  }

  document.getElementById("planets-grid").innerHTML = cartona;
  var plantDiv = document.querySelectorAll(".planet-card");
  plantDiv.forEach((div) => {
    div.addEventListener("click", (e) => {
      var index = div.getAttribute("plant-index");
      showPlantDeltails(index);
    });
  });
}

var planetDetailImage = document.getElementById("planet-detail-image");
var planetDetailName = document.getElementById("planet-detail-name");
var planetDetailDescription = document.getElementById(
  "planet-detail-description"
);
var planetDistance = document.getElementById("planet-distance");
var planetRadius = document.getElementById("planet-radius");
var planetMass = document.getElementById("planet-mass");
var planetDensity = document.getElementById("planet-density");
var planetOrbitalPeriod = document.getElementById("planet-orbital-period");
var planetRotation = document.getElementById("planet-rotation");
var planetMoons = document.getElementById("planet-moons");
var planetGravity = document.getElementById("planet-gravity");
var planetDiscoverer = document.getElementById("planet-discoverer");
var planetDiscoveryDate = document.getElementById("planet-discovery-date");
var planetBodyType = document.getElementById("planet-body-type");
var planetVolume = document.getElementById("planet-volume");
var massSpan = document.getElementById("mass-span");
var gravitySpan = document.getElementById("gravity-span");
var densitySpan = document.getElementById("density-span");
var axialTilt = document.getElementById("axial-tilt");
var planetPerihelion = document.getElementById("planet-perihelion");
var planetAphelion = document.getElementById("planet-aphelion");
var planetAxialTilt = document.getElementById("planet-axial-tilt");
var planetInclination = document.getElementById("planet-inclination");
var planetEccentricity = document.getElementById("planet-eccentricity");
var planetTemp = document.getElementById("planet-temp");
var planetEscape = document.getElementById("planet-escape");

function showPlantDeltails(index) {
  var planet = plants[index];

  var mass =
    planet.mass.massValue + "*" + "10^" + planet.mass.massExponent + " kg";
  var gravity = planet.gravity + " m/s²";
  var density = planet.density + "  g/cm³";
  var axialTilt = planet.axialTilt + "°";
  planetDetailImage.src = planet.image;
  planetDetailName.innerHTML = planet.englishName;
  planetDetailDescription.innerHTML = planet.description;
  planetDistance.innerHTML = planet.semimajorAxis + " km";
  planetRadius.innerHTML = planet.meanRadius + " km";
  planetMass.innerHTML = mass;
  planetDensity.innerHTML = density;
  planetOrbitalPeriod.innerHTML = planet.sideralOrbit + " days";
  var sideralRotation = Math.abs(planet.sideralRotation);
  planetRotation = sideralRotation * 24 + " hours";
  planetMoons.innerHTML = planet.moons.length + " Moons";
  planetGravity.innerHTML = gravity;
  planetDiscoverer.innerHTML = planet.discoveredBy;
  planetDiscoveryDate.innerHTML = planet.discoveryDate;
  planetBodyType.innerHTML = planet.bodyType;
  planetVolume.innerHTML =
    planet.vol.volValue + " *10^" + planet.vol.volExponent;
  massSpan.innerHTML = mass;
  gravitySpan.innerHTML = gravity;
  densitySpan.innerHTML = density;
  axialTilt.innerHTML = axialTilt;
  planetPerihelion.innerHTML = planet.perihelion + " km";
  planetAphelion.innerHTML = planet.aphelion + " km";
  planetEccentricity.innerHTML = planet.eccentricity;
  planetInclination.innerHTML = planet.inclination;
  planetAxialTilt.innerHTML = axialTilt;
  planetTemp.innerHTML = planet.avgTemp + "°C";
  planetEscape.innerHTML = planet.escape + " km/s";
}
var tbody = document.getElementById("planet-comparison-tbody");
var planet;
function displayPlanentComparison() {
  for (var i = 0; i < plants.length; i++) {
    planet = plants[i];
    var distanceAU = (planet.semimajorAxis / 149597870).toFixed(2);
    var diameter = Math.round(planet.meanRadius * 2).toLocaleString();
    var planetMass =
      planet.mass.massValue * Math.pow(10, planet.mass.massExponent);
    var earthMass = 5.972e24;
    var massComparedToEarth = (planetMass / earthMass).toFixed(3);
    var orbital = planet.sideralOrbit + " days";
    if(planet.sideralOrbit > 365){
      orbital = (planet.sideralOrbit / 365).toFixed(1) + " years" ;
    }
    var moonsCount = 0;
    if (Array.isArray(planet.moons)) {
      moonsCount = planet.moons.length;
    }
    var type = planet.type;
    var tr = document.createElement("tr");
    tr.classList.add("hover:bg-slate-800/30", "transition-colors");
    tr.innerHTML = `
  <td  class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
  <div class="flex items-center space-x-2 md:space-x-3">
                          <div
                            class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                            style="background-color:${getBackground(planet.id)}"
                          ></div>
                          <span
                            class="font-semibold text-sm md:text-base whitespace-nowrap"
                            >${planet.name}</span
                          >
                        </div>
  </td>
  <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${distanceAU}</td>
  <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${diameter}</td>
  <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${massComparedToEarth}</td>
  <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${orbital}</td>
  <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${moonsCount}</td>
  <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap"><span class="px-2 py-1 rounded text-xs ${getTypeclass(
    type
  )}">${type}</span></td>
`;
    tbody.appendChild(tr);
  }
}

function getBackground(plantName) {
  var backgrond = "";
  switch (plantName) {
    case "neptune":
      backgrond = "#2563eb";
      break;
    case "mercure":
      backgrond = "#6b7280";
      break;
    case "saturne":
      backgrond = "#fde047";
      break;
    case "uranus":
      backgrond = "#22d3ee";
      break;
    case "venus":
      backgrond = "#fb923c";
      break;
    case "earth":
      backgrond = "#3b82f6";
      break;
    case "jupiter":
      backgrond = "#fdba74";
      break;
    case "mars":
      backgrond = "#ef4444";
      break;
    case "terre":
      backgrond = "#283a65";
      break;
    default:
      backgrond = "#2563eb";
  }
  return backgrond;
}

function getTypeclass(type) {
  var customClass = "";
  switch (type) {
    case "Ice Giant":
      customClass = "icegaint";
      break;
    case "Gas Giant":
      customClass = "gasgiant";
      break;
    case "Terrestrial":
      customClass = "terrestrial";
      break;

    default:
      customClass = "defgiant";
  }
  return customClass;
}
