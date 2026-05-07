function saveTerm() {

    let term = document.getElementById("term").value;
    let definition = document.getElementById("definition").value;
    let example = document.getElementById("example").value;

    let newTerm = {
        term,
        definition,
        example
    };

    let terms = JSON.parse(localStorage.getItem("customTerms")) || [];

    terms.push(newTerm);

    localStorage.setItem("customTerms", JSON.stringify(terms));

    alert("Istilah berhasil ditambahkan!");

    window.location.href = "index.html";
}