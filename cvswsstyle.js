/*
Start 3/300K checker ================================================================================================================
*/

(function () {
    const WARRANTY_YEARS = 3;
    const WARRANTY_MILES = 300000;

    function parseDate(value) {
        const match = value.trim().match(
            /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/
        );

        if (!match) return null;

        const [, m, d, y] = match.map(Number);
        const date = new Date(Date.UTC(y, m - 1, d));

        if (
            date.getUTCFullYear() !== y ||
            date.getUTCMonth() !== m - 1 ||
            date.getUTCDate() !== d
        ) return null;

        return date;
    }

    function checkWarranty() {
        const service = document.querySelector(
            'input[name="inServiceDate"]'
        );
        const failure = document.querySelector(
            'input[name="failureDate"]'
        );
        const odometer = document.querySelector(
            'input[name="odometer"]'
        );
        const unit = document.querySelector(
            'select[name="odoUnit"]'
        );

        // Ignore pages without editable case fields.
        if (!service || !failure || !odometer || !unit)
            return;

        // Check warranty age.
        const start = parseDate(service.value);
        const end = parseDate(failure.value);

        let ageExceeded = false;

        if (start && end) {
            const expiration = new Date(start);
            expiration.setUTCFullYear(
                expiration.getUTCFullYear() + WARRANTY_YEARS
            );

            // Handle leap-day anniversaries.
            if (expiration.getUTCMonth() !== start.getUTCMonth()) {
                expiration.setUTCDate(0);
            }

            ageExceeded = end > expiration;
        }

        failure.classList.toggle(
            "warranty-exceeded", ageExceeded
        );

        // Check warranty mileage.
        const raw = odometer.value.replace(/,/g, "").trim();
        let miles = raw === "" ? NaN : Number(raw);

        if (unit.value === "35") {
            miles /= 1.609344;
        }

        const mileageExceeded =
            (unit.value === "43" || unit.value === "35") &&
            Number.isFinite(miles) &&
            miles > WARRANTY_MILES;

        odometer.classList.toggle(
            "warranty-exceeded", mileageExceeded
        );
    }

    // Check when the page loads.
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded", checkWarranty
        );
    } else {
        checkWarranty();
    }

    // Recheck whenever a field is edited.
    document.addEventListener("input", checkWarranty);
    document.addEventListener("change", checkWarranty);
})(); 

/*
End 3/300K checker ================================================================================================================
*/










