(function () {

    // ========================================
    // CORE FUNCTION - DO NOT REMOVE
    // ========================================

    function registerCheck(check, watchSelector = "") {

        function run() {
            try {
                check();
            } catch (error) {
                console.error(
                    "[CVSWS] " + check.name, error
                );
            }
        }

        // Run when the page loads.
        if (document.readyState === "loading") {
            document.addEventListener(
                "DOMContentLoaded", run
            );
        } else {
            run();
        }

        // Watch specified elements for changes.
        if (watchSelector) {

            function handleChange(event) {
                if (event.target.matches(watchSelector)) {
                    run();
                }
            }

            document.addEventListener(
                "input", handleChange
            );

            document.addEventListener(
                "change", handleChange
            );
        }
    }


    // ========================================
    // FEATURE 1 - WARRANTY AGE
    // ========================================

    registerCheck(function checkWarrantyAge() {

        const WARRANTY_YEARS = 3;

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

        const service = document.querySelector(
            'input[name="inServiceDate"]'
        );

        const failure = document.querySelector(
            'input[name="failureDate"]'
        );

        const filingType = document.querySelector(
            'select[name="filingClaimTo"]'
        );

        if (!service || !failure) return;

        const start = parseDate(service.value);
        const end = parseDate(failure.value);

        let ageExceeded = false;

        if (start && end) {
            const expiration = new Date(start);

            expiration.setUTCFullYear(
                expiration.getUTCFullYear() + WARRANTY_YEARS
            );

            // Handle leap-day anniversaries.
            if (
                expiration.getUTCMonth() !==
                start.getUTCMonth()
            ) {
                expiration.setUTCDate(0);
            }

            ageExceeded = end > expiration;
        }

        // Highlight failure date.
        failure.classList.toggle(
            "warranty-exceeded", ageExceeded
        );

        // Highlight visible in-service date.
        const serviceCell = service.previousElementSibling;

        if (serviceCell && serviceCell.matches("td.lText")) {
            serviceCell.classList.toggle(
                "warranty-exceeded", ageExceeded
            );
        }

        // Highlight filing type.
        filingType.classList.toggle(
            "warranty-exceeded", ageExceeded && filingType.value === "OEM"
        );


    }, 'input[name="failureDate"], input[name="inServiceDate"], select[name="filingClaimTo"]');


    // ========================================
    // FEATURE 2 - WARRANTY MILEAGE
    // ========================================

    registerCheck(function checkWarrantyMileage() {

        const WARRANTY_MILES = 300000;

        const odometer = document.querySelector(
            'input[name="odometer"]'
        );

        const unit = document.querySelector(
            'select[name="odoUnit"]'
        );

        if (!odometer || !unit) return;

        const raw = odometer.value
            .replace(/,/g, "").trim();

        let miles = raw === "" ? NaN : Number(raw);

        // Convert kilometers to miles.
        if (unit.value === "35") {
            miles /= 1.609344;
        }

        const mileageExceeded =
            (unit.value === "43" || unit.value === "35") &&
            Number.isFinite(miles) &&
            miles > WARRANTY_MILES;

       // Highlight Mileage
        odometer.classList.toggle(
            "warranty-exceeded", mileageExceeded
        );

        // Highlight filing type.
        filingType.classList.toggle(
            "warranty-exceeded", ageExceeded && filingType.value === "OEM"
        );



    }, 'input[name="odometer"], select[name="odoUnit"], select[name="filingClaimTo"]');


    // ========================================
    // FEATURE 3 - UNKNOWN OWNER
    // ========================================

registerCheck(function checkOwner() {

    // Check pages with an input field.
    const ownerInput = document.querySelector(
        "#ownerNameDisplayId"
    );

    if (ownerInput) {
        ownerInput.classList.toggle(
            "unknown-owner",
            ownerInput.value.trim().toUpperCase().startsWith("UNKNOWN")
        );
    }

    // Check pages with a table cell.
    document.querySelectorAll("td.rText").forEach(label => {

        if (label.textContent.trim() === "Owner Name:") {

            const owner = label.nextElementSibling;

            if (owner && owner.matches("td.lText")) {
                owner.classList.toggle(
                    "unknown-owner",
                    owner.textContent.trim().toUpperCase().startsWith("UNKNOWN")
                );
            }
        }
    });

}, '#ownerNameDisplayId');



    // ========================================
    // ADD FUTURE FEATURES HERE
    // ========================================






    
    // ========================================
    // ENDING BLOCK
    // ========================================

})();
