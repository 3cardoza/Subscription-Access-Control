function accessLevel() {
    const isPaidValue = document.getElementById("isPaid").value;
    const plan = document.getElementById("plan").value;
    const result = document.getElementById("accessLevel");

    if (isPaidValue === "" || plan === "") {
        result.textContent = "";
        return;
    }

    const isPaid = (isPaidValue === "true");
    const access =
        !isPaid ? "blocked" :
        plan === "premium" ? "full" :
        "limited";

    result.textContent = access;
}