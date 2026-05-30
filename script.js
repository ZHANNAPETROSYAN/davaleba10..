let asakiInputi = prompt("Enter your age:");
let filmisTipi = prompt("Enter movie type (regular or 3D):");
let drosMonakveti = prompt("Enter time of day (matinee or evening):");
let pasdakleba = prompt("Do you have a discount ticket? (yes or no):");

let asaki = Number(asakiInputi);
let biletisPasi = 0;

if (asaki < 10) {
    biletisPasi = 5;
} else if (asaki >= 10 && asaki <= 65) {
    biletisPasi = 15;
} else {
    biletisPasi = 10;
}

switch (filmisTipi) {
    case "3D":
    case "3d":
        biletisPasi = biletisPasi + 5;
        break;
}

switch (drosMonakveti) {
    case "evening":
    case "Evening":
        biletisPasi = biletisPasi + 5;
        break;
}

if (pasdakleba === "yes" || pasdakleba === "Yes") {
    biletisPasi = biletisPasi - 5;
}

console.log("ბილეთის ფასი თქვენთვის არის : " + biletisPasi + " ლარი.");