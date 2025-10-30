/* ===== אלמנטים ===== */
const itemTypeRadios   = Array.from(document.getElementsByName("itemType"));
const pocketRadios     = Array.from(document.getElementsByName("pocketType"));
const symbolCheckboxes = Array.from(document.getElementsByName("symbols"));

const allClothes = Array.from(document.getElementsByClassName("itemPic"));
const pocketPics = Array.from(document.getElementsByClassName("pocketPic"));
const symbolPics = Array.from(document.getElementsByClassName("symbolPic"));

const fullNameInput = document.getElementById("fullName");
const qtyInput      = document.getElementById("qty");
const notesInput    = document.getElementById("notes");

const orderBtn      = document.getElementById("orderButton");

/* Modal */
const summaryModal  = document.getElementById("summaryModal");
const summaryTextEl = document.getElementById("summaryText");
const closeSummary  = document.getElementById("closeSummary");

/* מפות לתצוגה יפה */
const ITEM_LABEL = {
    longsleeve: "חולצה ארוכה",
    hoodie: "קפוצ'ון (Hoodie)",
    polo: "חולצת פולו",
    tshirt: "חולצת טי-שרט",
};

const POCKET_LABEL = {
    none:  "ללא כיסים",
    chest: "כיס חזה בודד",
    two:   "כיס בשני הצדדים",
    zip:   "כיס עם רוכסן",
};

const SYMBOL_ID_BY_VALUE = {
    "לוגו קטן":      "symbol_logo",
    "הדפסה גדולה":   "symbol_print",
    "כיתוב על הגב":   "symbol_back",
    "סמל על השרוול":  "symbol_sleeve",
};

/* ===== פריוויו: בגד ===== */
function updateClothPreview() {
    const chosen = itemTypeRadios.find(r => r.checked)?.value;
    allClothes.forEach(img => img.classList.remove("on"));
    if (chosen) {
        const img = document.getElementById(`pic_${chosen}`);
        if (img) img.classList.add("on");
    }
}

/* ===== פריוויו: כיסים ===== */
function updatePocketPreview() {
    const selected = pocketRadios.find(r => r.checked);
    const targetId = selected?.dataset.pocketTarget;
    pocketPics.forEach(img => img.classList.toggle("on", img.id === targetId));
}

/* ===== פריוויו: סמלים ===== */
function updateSymbolsPreview() {
    symbolPics.forEach(img => img.classList.remove("on"));
    symbolCheckboxes.forEach(cb => {
        const id = SYMBOL_ID_BY_VALUE[cb.value];
        if (!id) return;
        const img = document.getElementById(id);
        if (img && cb.checked) img.classList.add("on");
    });
}

/* ===== ולידציה להפעלת הכפתור ===== */
function validateForm() {
    const nameOk = fullNameInput.value.trim().length > 0;
    orderBtn.disabled = !nameOk;
}

/* ===== בניית הסיכום והצגה ב-Modal ===== */
function buildAndShowSummary() {
    const name = fullNameInput.value.trim();
    const qty  = Math.max(1, parseInt(qtyInput.value || "1", 10));
    const notes = notesInput.value.trim();

    const chosenItemVal = itemTypeRadios.find(r => r.checked)?.value || "";
    const chosenItemTxt = ITEM_LABEL[chosenItemVal] || "";

    const chosenPocketVal = pocketRadios.find(r => r.checked)?.value || "none";
    const chosenPocketTxt = POCKET_LABEL[chosenPocketVal] || "";

    const symbols = symbolCheckboxes
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    const symbolsText = symbols.length ? symbols.join(", ") : "ללא";

    const summary = [
        `שם הלקוח: ${name || "—"}`,
        `מספר פריטים: ${qty}`,
        `הפריט: ${chosenItemTxt || "—"}`,
        `כיסים: ${chosenPocketTxt}`,
        `הדפסים: ${symbolsText}`,
        notes ? `הערות: ${notes}` : null,
    ].filter(Boolean).join("\n");

    summaryTextEl.textContent = summary;
    summaryModal.classList.add("show");
    summaryModal.setAttribute("aria-hidden", "false");
}

/* ===== סגירת המודל ===== */
function closeModal() {
    summaryModal.classList.remove("show");
    summaryModal.setAttribute("aria-hidden", "true");
}

/* ===== מאזינים ===== */
itemTypeRadios.forEach(r => r.addEventListener("change", updateClothPreview));
pocketRadios.forEach(r   => r.addEventListener("change", updatePocketPreview));
symbolCheckboxes.forEach(cb => cb.addEventListener("change", updateSymbolsPreview));

fullNameInput.addEventListener("input", validateForm);
qtyInput.addEventListener("input", validateForm);
notesInput.addEventListener("input", validateForm);

orderBtn.addEventListener("click", () => {
    if (!orderBtn.disabled) buildAndShowSummary();
});

closeSummary.addEventListener("click", closeModal);
summaryModal.addEventListener("click", (e) => {
    if (e.target === summaryModal) closeModal(); // סגירה בלחיצה מחוץ לקופסה
});

/* ===== Init ===== */
updateClothPreview();
updatePocketPreview();
updateSymbolsPreview();
validateForm();
