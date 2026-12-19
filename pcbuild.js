pc_form = document.getElementById("pc-form");
lang_eng_btn = document.getElementById("lang-eng");
lang_nor_btn = document.getElementById("lang-nor");

async function get_eng_pcbuild() {
    await get_and_set_content("pcbuild-eng.html");
    await get_and_execute_script("pcbuild.js");
}

async function get_nor_pcbuild() {
    await get_and_set_content("pcbuild-nor.html");
    await get_and_execute_script("pcbuild.js");
}

function build_mailto_body(form) {
    const nor = form.dataset.lang == "nor";
    const name = form.querySelector("#pc-name").value.trim();
    const email = form.querySelector("#pc-email").value.trim();
    const budget = form.querySelector("#pc-budget").value;
    const message = form.querySelector("#pc-message").value.trim();

    let body = `${nor ? "Navn" : "Name"}: ${name}\n`;
    body += `${nor ? "E-post" : "Reply-to"}: ${email}\n`;
    if (budget) body += `${nor ? "Budsjett" : "Budget"}: ${budget}\n`;
    body += `\n${message}\n`;
    return body;
}

pc_form.addEventListener('submit', function (e) {
    e.preventDefault();
    const nor = pc_form.dataset.lang == "nor";
    const subject = encodeURIComponent(nor ? "Forespørsel om skreddersydd PC" : "Custom PC inquiry");
    const body = encodeURIComponent(build_mailto_body(pc_form));
    window.location.href = `mailto:marius@mariusalexandersen.no?subject=${subject}&body=${body}`;
});

lang_eng_btn.addEventListener('click', get_eng_pcbuild);
lang_nor_btn.addEventListener('click', get_nor_pcbuild);