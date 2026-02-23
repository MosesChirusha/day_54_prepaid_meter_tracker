(function() {
            // ----- localStorage key -----
            const STORAGE_KEY = 'prepaidMeterTracker';

            // ----- default values -----
            const DEFAULTS = {
                units: 50.0,
                daily: 5.0,
                threshold: 10.0
            };

            // ----- DOM elements -----
            const unitsInput = document.getElementById('unitsInput');
            const dailyInput = document.getElementById('dailyInput');
            const thresholdInput = document.getElementById('thresholdInput');
            const updateBtn = document.getElementById('updateBtn');
            const resetBtn = document.getElementById('resetBtn');
            const addUnitBtn = document.getElementById('addUnitBtn');
            const subUnitBtn = document.getElementById('subUnitBtn');
            const useDailyBtn = document.getElementById('useDailyBtn');

            const displayUnits = document.getElementById('displayUnits');
            const displayDays = document.getElementById('displayDays');
            const displayThreshold = document.getElementById('displayThreshold');
            const progressFill = document.getElementById('progressFill');
            const progressPercent = document.getElementById('progressPercent');
            const alertContainer = document.getElementById('alertContainer');

            // ----- state (always in sync with inputs after load/update) -----
            let currentUnits = DEFAULTS.units;
            let dailyConsumption = DEFAULTS.daily;
            let threshold = DEFAULTS.threshold;

            // ----- load from localStorage -----
            function loadFromStorage() {
                const stored = localStorage.getItem(STORAGE_KEY);
                if (stored) {
                    try {
                        const data = JSON.parse(stored);
                        // validate & assign
                        if (typeof data.units === 'number' && data.units >= 0) currentUnits = data.units;
                        if (typeof data.daily === 'number' && data.daily >= 0) dailyConsumption = data.daily;
                        if (typeof data.threshold === 'number' && data.threshold >= 0) threshold = data.threshold;
                    } catch (e) {
                        console.warn('invalid storage, using defaults');
                    }
                }
                // update input fields to match loaded values
                unitsInput.value = currentUnits.toFixed(1);
                dailyInput.value = dailyConsumption.toFixed(1);
                thresholdInput.value = threshold.toFixed(1);
                refreshDisplay();
            }

            // ----- save to localStorage -----
            function saveToStorage() {
                const data = {
                    units: currentUnits,
                    daily: dailyConsumption,
                    threshold: threshold
                };
                localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            }

            // ----- recalc days & update UI -----
            function refreshDisplay() {
                // update displayed numbers
                displayUnits.innerText = currentUnits.toFixed(1);
                displayThreshold.innerText = threshold.toFixed(1);

                // days left (avoid division by zero)
                let daysLeft = 0;
                if (dailyConsumption > 0) {
                    daysLeft = currentUnits / dailyConsumption;
                } else {
                    daysLeft = currentUnits > 0 ? 999 : 0; // very large if no consumption
                }
                const daysFormatted = (dailyConsumption > 0) ? daysLeft.toFixed(1) : '∞';
                displayDays.innerText = daysFormatted;

                // progress compared to threshold (if units below threshold, bar shows % of threshold)
                let fillPercent = 0;
                if (threshold > 0) {
                    // We want to show how close we are to the threshold: 100% means units >= threshold, 50% means half of threshold, etc.
                    // But we cap at 100% (when units >= threshold)
                    const percentOfThreshold = Math.min(100, (currentUnits / threshold) * 100);
                    fillPercent = Math.max(0, percentOfThreshold);
                } else {
                    // if threshold is zero, bar full when units>0?
                    fillPercent = currentUnits > 0 ? 100 : 0;
                }
                progressFill.style.width = fillPercent + '%';
                progressPercent.innerText = Math.round(fillPercent) + '%';

                // alert logic
                let alertHtml = '';
                if (currentUnits <= 0) {
                    alertHtml = `<div class="alert-box warning">OUT OF UNITS! Meter has stopped. Please recharge immediately.</div>`;
                } else if (currentUnits <= threshold) {
                    alertHtml = `<div class="alert-box warning">LOW UNITS — only ${currentUnits.toFixed(1)} kWh left. Recharge soon to avoid outage.</div>`;
                } else if (dailyConsumption > 0 && daysLeft < 2) {
                    alertHtml = `<div class="alert-box">⏳ Less than 2 days remaining (${daysLeft.toFixed(1)} days). Consider buying units.</div>`;
                } else {
                    alertHtml = `<div class="alert-box" style="background:#e2f3e6; border-left-color:#479f7a;">Units are sufficient. Remember to check again tomorrow.</div>`;
                }
                alertContainer.innerHTML = alertHtml;

                // also update input fields to reflect current state (in case they changed via quick buttons)
                unitsInput.value = currentUnits.toFixed(1);
                dailyInput.value = dailyConsumption.toFixed(1);
                thresholdInput.value = threshold.toFixed(1);
            }

            // ----- update from input fields (save) -----
            function updateFromInputs() {
                const newUnits = parseFloat(unitsInput.value);
                const newDaily = parseFloat(dailyInput.value);
                const newThreshold = parseFloat(thresholdInput.value);

                if (isNaN(newUnits) || newUnits < 0) {
                    alert('Please enter a valid positive number for units.');
                    return;
                }
                if (isNaN(newDaily) || newDaily < 0) {
                    alert('Daily consumption must be 0 or positive.');
                    return;
                }
                if (isNaN(newThreshold) || newThreshold < 0) {
                    alert('Threshold must be a positive number.');
                    return;
                }

                currentUnits = newUnits;
                dailyConsumption = newDaily;
                threshold = newThreshold;

                saveToStorage();
                refreshDisplay();
            }

            // ----- reset to defaults -----
            function resetToDefaults() {
                currentUnits = DEFAULTS.units;
                dailyConsumption = DEFAULTS.daily;
                threshold = DEFAULTS.threshold;
                unitsInput.value = currentUnits.toFixed(1);
                dailyInput.value = dailyConsumption.toFixed(1);
                thresholdInput.value = threshold.toFixed(1);
                saveToStorage();
                refreshDisplay();
            }

            // ----- quick adjust buttons -----
            function addUnit(amount = 1.0) {
                currentUnits += amount;
                if (currentUnits < 0) currentUnits = 0;
                saveToStorage();
                refreshDisplay();
            }

            function subUnit(amount = 1.0) {
                currentUnits = Math.max(0, currentUnits - amount);
                saveToStorage();
                refreshDisplay();
            }

            function useOneDay() {
                if (dailyConsumption > 0) {
                    currentUnits = Math.max(0, currentUnits - dailyConsumption);
                } else {
                    alert('Daily consumption is zero; cannot simulate a day.');
                    return;
                }
                saveToStorage();
                refreshDisplay();
            }

            // ----- attach event listeners -----
            updateBtn.addEventListener('click', updateFromInputs);
            resetBtn.addEventListener('click', resetToDefaults);

            addUnitBtn.addEventListener('click', () => addUnit(1.0));
            subUnitBtn.addEventListener('click', () => subUnit(1.0));
            useDailyBtn.addEventListener('click', useOneDay);

            // optional: update on Enter key in inputs
            [unitsInput, dailyInput, thresholdInput].forEach(input => {
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') updateFromInputs();
                });
            });

            // ----- initial load -----
            loadFromStorage();

            // if first time, ensure defaults saved
            if (!localStorage.getItem(STORAGE_KEY)) {
                saveToStorage();
            }
            refreshDisplay();
        })();