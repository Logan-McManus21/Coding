// Glove builder and demo cart. No data is sent to a server.
const models = {
    infield: "11.5-inch infield",
    outfield: "12.75-inch outfield",
    pitcher: "12-inch pitcher",
    stock: "Black fielding"
};
const colors = {
    tan: "#bb8452",
    black: "#20252c",
    navy: "#192a3b",
    red: "#a53432",
    white: "#ffffff"
};

const params = new URLSearchParams(window.location.search);
const builder = document.getElementById("builder-form");

function setSelect(id, value) {
    const select = document.getElementById(id);
    if (select && value && Array.from(select.options).some(option => option.value === value)) {
        select.value = value;
    }
}

if (builder) {
    ["model", "hand", "leather", "laces"].forEach(id => setSelect(id, params.get(id)));

    function updateDesign() {
        const model = document.getElementById("model").value;
        const hand = document.getElementById("hand").value;
        const leather = document.getElementById("leather").value;
        const laces = document.getElementById("laces").value;
        document.getElementById("leather-swatch").style.backgroundColor = colors[leather];
        document.getElementById("lace-swatch").style.backgroundColor = colors[laces];
        document.getElementById("design-summary").textContent =
            models[model] + " glove, " + hand + "-hand throw, " + leather +
            " leather and " + laces + " laces.";
    }
    builder.addEventListener("change", updateDesign);
    updateDesign();
}

if (document.getElementById("stock-form")) {
    setSelect("hand", params.get("hand"));
}

const cartItem = document.getElementById("cart-item");
if (cartItem) {
    const model = params.get("model");
    const hand = params.get("hand");
    const leather = params.get("leather");
    const laces = params.get("laces");
    const validModel = Object.hasOwn(models, model);
    const validHand = ["right", "left"].includes(hand);
    const validColors = ["tan", "black", "navy", "red"].includes(leather) &&
        ["black", "tan", "white", "red"].includes(laces);

    if (validModel && validHand && (model === "stock" || validColors)) {
        cartItem.hidden = false;
        document.getElementById("empty-cart").hidden = true;
        document.getElementById("cart-title").textContent =
            models[model] + " glove";
        document.getElementById("cart-details").textContent =
            "Throwing hand: " + hand + ". Leather: " +
            (model === "stock" ? "black" : leather) + ". Laces: " +
            (model === "stock" ? "tan" : laces) + ". Quantity: 1.";
        document.getElementById("edit-design").href = model === "stock"
            ? "glove-details.html?hand=" + encodeURIComponent(hand)
            : "glove-builder.html?" + params.toString();
    }
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        document.getElementById("contact-status").textContent =
            "Your sample question has been completed. No message was sent.";
        contactForm.reset();
    });
}
