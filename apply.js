/**
 * Crexa Careers Application Page Javascript
 * Handles multi-step form transitions, validation, custom country dropdown, and file upload zone.
 */

document.addEventListener('DOMContentLoaded', () => {
    // State Variables
    let currentStep = 1;
    const totalSteps = 3;
    let initCanvasCallback = null;
    let hasDrawn = false;

    // Elements
    const form = document.getElementById('applyForm');
    const steps = document.querySelectorAll('.form-step');
    const progressLine = document.getElementById('progress-line');
    const indicators = document.querySelectorAll('.step-indicator');
    
    // Navigation Buttons
    const nextBtn1 = document.getElementById('next-btn-1');
    const nextBtn2 = document.getElementById('next-btn-2');
    const backBtn1 = document.getElementById('back-btn-1');
    const backBtn2 = document.getElementById('back-btn-2');
    const submitBtn = document.getElementById('submit-btn');
    const submitSpinner = document.getElementById('submit-spinner');
    
    // Country Selector Dropdown
    const countrySelector = document.getElementById('countrySelector');
    const selectedFlag = document.getElementById('selectedFlag');
    const countryDropdown = document.getElementById('countryDropdown');
    const countryOptions = document.querySelectorAll('.country-option');
    const phonePrefixInput = document.getElementById('phonePrefix');
    
    // File Upload Zone
    const dropzone = document.getElementById('dropzone');
    const resumeInput = document.getElementById('resume');
    const fileInfo = document.getElementById('fileInfo');
    const fileNameDisplay = document.getElementById('fileName');
    const removeFileBtn = document.getElementById('removeFileBtn');
    
    // Screens
    const successScreen = document.getElementById('success-screen');

    /* ==========================================================================
       1. URL Query Parameter Handling
       ========================================================================== */
    const urlParams = new URLSearchParams(window.location.search);
    const roleParam = urlParams.get('role');
    if (roleParam) {
        const positionSelect = document.getElementById('position');
        if (positionSelect) {
            // Check if option exists in dropdown
            const optionExists = Array.from(positionSelect.options).some(option => option.value === roleParam);
            if (optionExists) {
                positionSelect.value = roleParam;
            }
        }
    }

    /* ==========================================================================
       2. Step Navigation & Progress Bar
       ========================================================================== */
    function updateProgress() {
        // Update line width: Step 1 (0%), Step 2 (50%), Step 3 (100%)
        const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
        progressLine.style.width = `${percentage}%`;

        // Update step indicator active/completed states
        indicators.forEach((indicator, index) => {
            const stepNum = index + 1;
            const circle = indicator.querySelector('.step-circle');
            indicator.classList.remove('active', 'completed');
            
            if (circle) {
                if (stepNum < currentStep) {
                    indicator.classList.add('completed');
                    circle.innerHTML = `
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    `;
                } else {
                    circle.innerHTML = stepNum;
                    if (stepNum === currentStep) {
                        indicator.classList.add('active');
                    }
                }
            }
        });
    }

    function goToStep(stepNum) {
        if (stepNum < 1 || stepNum > totalSteps) return;

        // Hide current step, show target step
        steps.forEach(step => {
            step.classList.remove('active');
        });
        
        document.getElementById(`step-${stepNum}`).classList.add('active');
        currentStep = stepNum;
        updateProgress();

        // Dynamically update the top page titles to match mockup
        const headerTitle = document.querySelector('.apply-header h1');
        const headerSubtitle = document.querySelector('.apply-header .subtitle');
        if (headerTitle && headerSubtitle) {
            if (stepNum === 1) {
                headerTitle.textContent = "Step 1 - Personal Information";
                headerSubtitle.textContent = "Please enter your contact details to start your application.";
            } else if (stepNum === 2) {
                headerTitle.textContent = "Step 2 - Professional Details";
                headerSubtitle.textContent = "Please provide information about your professional experience and the role you are applying for.";
            } else if (stepNum === 3) {
                headerTitle.textContent = "Step 3 - Documents & Submission";
                headerSubtitle.textContent = "Please upload your resume and submit your application.";
            }
        }

        // Setup signature canvas dimensions when Step 3 becomes active
        if (stepNum === 3 && typeof initCanvasCallback === 'function') {
            setTimeout(initCanvasCallback, 100);
        }

        // Scroll to top of card for smooth UX on mobile
        const formCard = document.querySelector('.apply-form-card');
        if (formCard) {
            formCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    /* ==========================================================================
       3. Input Validation Logic
       ========================================================================== */
    function showError(elementId, show = true) {
        const input = document.getElementById(elementId);
        if (!input) return;

        const group = input.closest('.form-group');
        if (group) {
            if (show) {
                group.classList.add('has-error');
            } else {
                group.classList.remove('has-error');
            }
        }
    }

    // Clear error class when typing/modifying inputs
    const allInputs = form.querySelectorAll('input, select, textarea');
    allInputs.forEach(input => {
        const inputEvent = input.tagName === 'SELECT' ? 'change' : 'input';
        input.addEventListener(inputEvent, () => {
            showError(input.id, false);
        });
    });

    function validateStep(stepNum) {
        let isValid = true;

        if (stepNum === 1) {
            // First Name
            const firstName = document.getElementById('firstName');
            if (!firstName.value.trim()) {
                showError('firstName', true);
                isValid = false;
            } else {
                showError('firstName', false);
            }

            // Last Name
            const lastName = document.getElementById('lastName');
            if (!lastName.value.trim()) {
                showError('lastName', true);
                isValid = false;
            } else {
                showError('lastName', false);
            }

            // Email Address
            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
                showError('email', true);
                isValid = false;
            } else {
                showError('email', false);
            }

            // Phone Number
            const phone = document.getElementById('phone');
            // Allow numbers, spaces, dashes, parentheses. Min 6 digits.
            const phoneRegex = /^[0-9\s\-()]{6,20}$/;
            if (!phone.value.trim() || !phoneRegex.test(phone.value.trim())) {
                showError('phone', true);
                isValid = false;
            } else {
                showError('phone', false);
            }
        } 
        else if (stepNum === 2) {
            // Current Position
            const currentPosition = document.getElementById('currentPosition');
            if (!currentPosition.value.trim()) {
                showError('currentPosition', true);
                isValid = false;
            } else {
                showError('currentPosition', false);
            }

            // Current CTC
            const currentCtc = document.getElementById('currentCtc');
            if (!currentCtc.value.trim()) {
                showError('currentCtc', true);
                isValid = false;
            } else {
                showError('currentCtc', false);
            }

            // Expected CTC
            const expectedCtc = document.getElementById('expectedCtc');
            if (!expectedCtc.value.trim()) {
                showError('expectedCtc', true);
                isValid = false;
            } else {
                showError('expectedCtc', false);
            }

            // Applying For (position select)
            const position = document.getElementById('position');
            if (!position.value) {
                showError('position', true);
                isValid = false;
            } else {
                showError('position', false);
            }

            // Available to Join
            const availableToJoin = document.getElementById('availableToJoin');
            if (!availableToJoin.value) {
                showError('availableToJoin', true);
                isValid = false;
            } else {
                showError('availableToJoin', false);
            }
        } 
        else if (stepNum === 3) {
            // LinkedIn URL
            const linkedin = document.getElementById('linkedin');
            if (!linkedin.value.trim()) {
                showError('linkedin', true);
                isValid = false;
            } else {
                try {
                    new URL(linkedin.value.trim());
                    showError('linkedin', false);
                } catch (_) {
                    showError('linkedin', true);
                    isValid = false;
                }
            }

            // Resume/CV File
            const resume = document.getElementById('resume');
            if (!resume.files || resume.files.length === 0) {
                showError('resume', true);
                isValid = false;
            } else {
                showError('resume', false);
            }

            // Signature (file or canvas drawing)
            const sigFile = document.getElementById('sigFile');
            const canvasHasDrawn = hasDrawn;
            if ((!sigFile.files || sigFile.files.length === 0) && !canvasHasDrawn) {
                showError('sigFile', true);
                showError('signatureCanvas', true);
                isValid = false;
            } else {
                showError('sigFile', false);
                showError('signatureCanvas', false);
            }
        }

        return isValid;
    }

    // Step Navigation Click Bindings
    if (nextBtn1) {
        nextBtn1.addEventListener('click', () => {
            if (validateStep(1)) {
                goToStep(2);
            }
        });
    }

    if (nextBtn2) {
        nextBtn2.addEventListener('click', () => {
            if (validateStep(2)) {
                goToStep(3);
            }
        });
    }

    if (backBtn1) {
        backBtn1.addEventListener('click', () => {
            goToStep(1);
        });
    }

    if (backBtn2) {
        backBtn2.addEventListener('click', () => {
            goToStep(2);
        });
    }

    // Make Progress Tracker Step Indicators Clickable
    indicators.forEach((indicator, index) => {
        indicator.style.cursor = 'pointer';
        indicator.addEventListener('click', () => {
            const targetStep = index + 1;
            if (targetStep === currentStep) return;
            
            if (targetStep < currentStep) {
                // Going backward is always allowed
                goToStep(targetStep);
            } else {
                // Going forward: validate all steps leading to it
                let canAdvance = true;
                for (let s = currentStep; s < targetStep; s++) {
                    if (!validateStep(s)) {
                        canAdvance = false;
                        break;
                    }
                }
                if (canAdvance) {
                    goToStep(targetStep);
                }
            }
        });
    });

    /* ==========================================================================
       4. Country Selector & Prefix Code Dropdown
       ========================================================================== */
    selectedFlag.addEventListener('click', (e) => {
        e.stopPropagation();
        countryDropdown.classList.toggle('open');
    });

    countryOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Get data parameters
            const code = option.getAttribute('data-code');
            const country = option.getAttribute('data-country');
            
            // Update selected view
            const flagSvgClone = option.querySelector('.flag-svg').cloneNode(true);
            
            // Clear current flag and prepend new flag
            const currentFlagSvg = selectedFlag.querySelector('.flag-svg');
            if (currentFlagSvg) {
                currentFlagSvg.replaceWith(flagSvgClone);
            }
            
            // Update code text
            selectedFlag.querySelector('.country-code').textContent = code;
            
            // Update hidden input
            phonePrefixInput.value = code;
            
            // Update active option
            countryOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            // Close dropdown
            countryDropdown.classList.remove('open');
            
            // Trigger focus on phone input
            document.getElementById('phone').focus();
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        countryDropdown.classList.remove('open');
    });

    /* ==========================================================================
       5. File Upload Zones & Signature Canvas Drawing Pad
       ========================================================================== */
    function setupFileUpload(dropzoneId, inputId, fileInfoId, fileNameId, removeBtnId, allowedExtensions) {
        const dropzone = document.getElementById(dropzoneId);
        const input = document.getElementById(inputId);
        const fileInfo = document.getElementById(fileInfoId);
        const fileName = document.getElementById(fileNameId);
        const removeBtn = document.getElementById(removeBtnId);
        
        if (!dropzone || !input) return;
        
        dropzone.addEventListener('click', (e) => {
            if (e.target.closest(`#${fileInfoId}`) || e.target.closest(`#${removeBtnId}`)) return;
            input.click();
        });
        
        // Prevent default drag behaviors
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, e => {
                e.preventDefault();
                e.stopPropagation();
            });
        });
        
        // Dragover highlight
        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, () => dropzone.classList.add('dragover'));
        });
        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, () => dropzone.classList.remove('dragover'));
        });
        
        dropzone.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                input.files = files;
                handleFileSelection(files[0]);
            }
        });
        
        input.addEventListener('change', () => {
            if (input.files.length > 0) {
                handleFileSelection(input.files[0]);
            }
        });
        
        function handleFileSelection(file) {
            const maxSize = 10 * 1024 * 1024; // 10MB
            
            if (!allowedExtensions.exec(file.name)) {
                alert('Invalid file format.');
                resetFileInput();
                return;
            }
            if (file.size > maxSize) {
                alert('File size exceeds 10MB limit.');
                resetFileInput();
                return;
            }
            
            fileName.textContent = file.name;
            fileInfo.style.display = 'flex';
            
            // Hide standard choose button & labels inside box
            const chooseBtn = dropzone.querySelector('.btn-choose-file');
            const labels = dropzone.querySelector('.upload-labels');
            if (chooseBtn) chooseBtn.style.visibility = 'hidden';
            if (labels) labels.style.visibility = 'hidden';
            
            showError(inputId, false);
            
            // If it is the signature file, hide canvas error
            if (inputId === 'sigFile') {
                showError('signatureCanvas', false);
            }
        }
        
        function resetFileInput() {
            input.value = '';
            fileInfo.style.display = 'none';
            
            const chooseBtn = dropzone.querySelector('.btn-choose-file');
            const labels = dropzone.querySelector('.upload-labels');
            if (chooseBtn) chooseBtn.style.visibility = 'visible';
            if (labels) labels.style.visibility = 'visible';
        }
        
        if (removeBtn) {
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                resetFileInput();
            });
        }
        
        return { reset: resetFileInput };
    }

    // Initialize File Upload Zones
    const cvUploader = setupFileUpload('cvDropzone', 'resume', 'cvFileInfo', 'cvFileName', 'cvRemoveFileBtn', /(\.pdf|\.doc|\.docx)$/i);
    const sigUploader = setupFileUpload('sigDropzone', 'sigFile', 'sigFileInfo', 'sigFileName', 'sigRemoveFileBtn', /(\.png|\.jpg|\.jpeg|\.pdf|\.doc|\.docx)$/i);

    // Signature Canvas Drawing Logic
    const canvas = document.getElementById('signatureCanvas');
    const signatureDataInput = document.getElementById('signatureData');
    const sigPlaceholder = document.getElementById('sigPlaceholder');
    const clearSigBtn = document.getElementById('clearSigBtn');
    
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;
    
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        function setupCanvas() {
            // Set canvas resolution to match its displayed bounding client rect
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
            ctx.strokeStyle = '#000000';
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.lineWidth = 2.5;
            
            // Grid canvas lines need to draw in background if background-image style is disabled, 
            // but CSS background-image repeats perfectly.
        }
        
        // Assign setupCanvas globally so we can trigger it from goToStep(3)
        initCanvasCallback = setupCanvas;
        window.addEventListener('resize', setupCanvas);
        
        function draw(e) {
            if (!isDrawing) return;
            
            const rect = canvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            
            const x = clientX - rect.left;
            const y = clientY - rect.top;
            
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(x, y);
            ctx.stroke();
            
            lastX = x;
            lastY = y;
            
            if (!hasDrawn) {
                hasDrawn = true;
                if (sigPlaceholder) sigPlaceholder.style.display = 'none';
                showError('signatureCanvas', false);
                showError('sigFile', false);
            }
        }
        
        function startDrawing(e) {
            isDrawing = true;
            const rect = canvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            
            lastX = clientX - rect.left;
            lastY = clientY - rect.top;
        }
        
        function stopDrawing() {
            if (isDrawing) {
                isDrawing = false;
                signatureDataInput.value = canvas.toDataURL();
            }
        }
        
        // Mouse Events
        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseleave', stopDrawing);
        
        // Touch Events for mobile device drawing
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            startDrawing(e);
        });
        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            draw(e);
        });
        canvas.addEventListener('touchend', stopDrawing);
        
        // Clear signature canvas
        if (clearSigBtn) {
            clearSigBtn.addEventListener('click', (e) => {
                e.preventDefault();
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                signatureDataInput.value = '';
                hasDrawn = false;
                if (sigPlaceholder) sigPlaceholder.style.display = 'block';
            });
        }
    }

    /* ==========================================================================
       6. Form Submission Logic
       ========================================================================== */
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate final step
        if (!validateStep(3)) {
            return;
        }

        // Gather Form Data
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => {
            if (key === 'resume') {
                data[key] = value.name; // Don't print binary data to log
            } else {
                data[key] = value;
            }
        });

        // Add phone code prefix to phone number
        data.fullPhone = phonePrefixInput.value + ' ' + data.phone;
        
        console.log('Application Form Data Submitted:', data);

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate network API request delay
        setTimeout(() => {
            // Hide Form Card and progress indicator active state
            form.style.display = 'none';
            
            // Advance progress tracker to final completed state
            currentStep = totalSteps;
            updateProgress();
            indicators.forEach(ind => ind.classList.add('completed'));

            // Show Success Screen
            successScreen.classList.add('active');
            
            // Scroll to success message
            successScreen.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 1500);
    });
});
