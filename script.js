const content = document.getElementById("content");
const home_btn = document.getElementById("home");
const about_btn = document.getElementById("about");
const project_btn = document.getElementById("projects");
const cv_btn = document.getElementById("cv");
const pcbuild_btn = document.getElementById("pcbuild");
const darkmode_btn = document.getElementById("darkmode");

let play_warships;
let lang_eng_btn;
let lang_nor_btn;
let pc_form;

async function get_and_set_content(content_sel) {
    const res = await fetch(content_sel);
    const text = await res.text();
    content.innerHTML = text;
}

async function get_and_execute_script(script_sel) {
    const res = await fetch(script_sel);
    const text = await res.text();
    const scriptElement = document.createElement("script");
    scriptElement.textContent = text;
    content.appendChild(scriptElement);
}

function get_home() {
    switch_lang = true;
    get_and_set_content("home.html")
}

function get_about() {
    switch_lang = true;
    get_and_set_content("about.html")
}

async function get_project() {
    switch_lang = true;
    await get_and_set_content("projects.html")
    await get_and_execute_script("projects.js");
}

async function get_cv() {
    await get_and_set_content("cv-eng.html");
    await get_and_execute_script("cv.js");
}

async function load_spinningwheel() {
    await get_and_execute_script("projects.js");
    add_spinningwheel_iframe_to_content();
}

async function load_boatgame() {
    await get_and_execute_script("projects.js");
    add_game_iframe_to_content();
}

async function get_pcbuild() {
    await get_and_set_content("pcbuild-eng.html");
    await get_and_execute_script("pcbuild.js");
}

function darkmode() {
    document.documentElement.classList.toggle("light-mode");
}

home_btn.addEventListener('click', get_home);
about_btn.addEventListener('click', get_about);
project_btn.addEventListener('click', get_project);
cv_btn.addEventListener('click', get_cv);
pcbuild_btn.addEventListener('click', get_pcbuild);
darkmode_btn.addEventListener('click',darkmode);

const destination = document.location.href.split('/').pop();

switch(destination) {
    case "#spinningwheel":
    case "#spinnehjul": {
        load_spinningwheel();
        break;
    }
    case "#boats":
    case "#boatgame":
    case "#game": {
        load_boatgame();
        break;
    }
    case "#projects": {
        get_project();
        break;
    }
    case "#cv": {
        get_cv();
        break;
    }
    case "#pcbuild": {
        get_pcbuild();
        break;
    }
    default: {
        get_home();
        break;
    }
}
