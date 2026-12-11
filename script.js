
const output = document.getElementById("terminal-output");
const form = document.getElementById("terminal-form");
const input = document.getElementById("command-input");

function printMessage(message) {
    const line = document.createElement("p");
    line.textContent = message;
        line.dataset.speak = message;
    output.appendChild(line);
}

const welcomeMessages = [
    "CONNECTION ESTABLISHED",
    "",
    "WARNING: UNIDENTIFIED ACTIVITY DETECTED.",
    "Several files and readings appear to be corrupted.",
    "Original researcher: UNKNOWN.",
    "Research assistant: ONLINE.",
    "",
    "A small voice emerges from the computer...",
    "",
  "RESEARCH ASSISTANT: CONNECTION STATUS UNKNOWN.",
    "",
    "Type 'help' to view available commands.",
    "P.S, don't trust the mascot. The little one below me."
];

let messageIndex = 0;

function showWelcome() {
    if (messageIndex >= welcomeMessages.length) {
        input.focus();
        return;
    }

    printMessage(welcomeMessages[messageIndex]);
    messageIndex++;

    setTimeout(showWelcome, 450);
}

const researchFiles = {
    observation_a: `========================================
FILE: OBSERVATION_A
CLASSIFICATION: INITIAL DETECTION
========================================

TARGET: VESPER-9
OBJECT CLASSIFICATION: UNKNOWN
OBSERVATORY: DEEP SPACE ARRAY 03

REFERENCE WAVELENGTH:
500.000 nm

OBSERVED WAVELENGTH:
500.106 nm

SPECTRAL DISPLACEMENT:
+0.106 nm

The detected line appears shifted toward
the red end of the spectrum.

INITIAL SYSTEM INTERPRETATION:
OBJECT RECEDING AT HIGH VELOCITY.

WARNING:
This interpretation has not been verified.

========================================
END OF FILE
========================================`,

    observation_b: `========================================
FILE: OBSERVATION_B
CLASSIFICATION: INDEPENDENT MEASUREMENTS
========================================

TARGET: VESPER-9

RADIAL VELOCITY:
+0.6 km/s

MEASUREMENT UNCERTAINTY:
±0.8 km/s

Positive values indicate motion away
from the observatory.

ESTIMATED MASS:
1.00 solar masses

ESTIMATED RADIUS:
0.0100 solar radii

Measurements obtained independently.

========================================
END OF FILE
========================================`,

    observation_c: `========================================
FILE: OBSERVATION_C
CLASSIFICATION: INSTRUMENT CALIBRATION
========================================

INSTRUMENT: SPECTROMETER 03

KNOWN WAVELENGTH:
600.000 nm

MEASURED WAVELENGTH:
600.000 nm

MAXIMUM CALIBRATION DRIFT:
±0.001 nm

CALIBRATION STATUS:
PASSED

No significant wavelength offset detected.

========================================
END OF FILE
========================================`,

    researcher_notes: `========================================
FILE: RESEARCHER_NOTES
AUTHOR: UNKNOWN
========================================

SUBJECT: INTERPRETING SPECTRAL REDSHIFT

Redshift occurs when light is observed
at a longer wavelength than its original
wavelength.

z = (observed - reference) / reference

Redshift does not always mean an object
is moving away.

GRAVITATIONAL REDSHIFT:

Light loses energy as it escapes a
gravitational field, increasing its
wavelength.

For a sufficiently weak gravitational
field:

z = GM / (Rc²)

For convenience, use:

z_grav ≈ 2.12 × 10^-6 ×
(M / solar mass) / (R / solar radius)

M = mass
R = radius

"Why does the system assume every
redshift is caused by recession?"

========================================
END OF FILE
========================================`
};


function readResearchFile(filename) {
    const file = researchFiles[filename];

    if (!file) {
        printMessage("ERROR: FILE NOT FOUND.");
        printMessage("Check the filename and try again.");
        return;
    }

    printMessage("OPENING FILE: " + filename.toUpperCase());
    printMessage("");

    file.split("\n").forEach(line => {
        printMessage(line);
    });
}

let investigationStage = 0;
let calculationAttempts = 0;
let interpretationAttempts = 0;

const commands = {
  help: () => {
    printMessage("AVAILABLE COMMANDS:");
    printMessage("help - Display commands.");
    printMessage("scan - Scan for activity.");
    printMessage("inspect - Inspect research notes.");
    printMessage("clear - Clear the terminal.");
    printMessage("reports - Access the research archive.");
    printMessage("read [filename] - Read an archived file.");
    printMessage("assess - Begin the VESPER-9 investigation.");
    printMessage("answer - Continue the active investigation.");
    siriusSpeaks("Of course YOU'D need help.");
},

giveup: () => {
    if (investigationStage === 1 && calculationAttempts >= 3) {
        siriusSpeaks("The redshift is 0.000212. There. I did your homework. Don't tell anyone.");

    } else if (investigationStage === 2 && interpretationAttempts >= 3) {
        siriusSpeaks("It's gravitational redshift. The star's strong gravitational field shifts the light toward longer wavelengths.");

    } else {
        printMessage("REQUEST DENIED.");
        printMessage("ASSISTANCE NOT YET AVAILABLE.");
    }
},

   scan: () => {
    printMessage("SCANNING CELESTIAL DATABASE...");
    printMessage("WARNING: UNKNOWN SIGNAL DETECTED.");
    printMessage("Coordinates: [DATA CORRUPTED]");

    siriusSpeaks("That's... probably not supposed to happen.");
},

  inspect: () => {
    printMessage("OPENING RESEARCH NOTES...");
    printMessage("FILE STATUS: CORRUPTED.");
    printMessage("A strange symbol appears repeatedly in the records...");

    siriusSpeaks("I've seen that symbol before... Hmmm. What'd you know? Sure, I'm a cat, but Canis Major is a dog. I'm done with these stereotypes!!!");
},

    clear: () => {
         siriusSpeaks("Did you think that would erase me? Boo.");
        output.replaceChildren();
    },


reports: () => {
    printMessage("ACCESSING RESEARCH ARCHIVE...");
    printMessage("");
    printMessage("CASE 001: THE IMPOSSIBLE REDSHIFT");
    printMessage("Three observation records recovered.");
    printMessage("One research note recovered.");
    printMessage("Some data may be unreliable.");
    printMessage("");
    printMessage("AVAILABLE FILES:");
    printMessage("observation_a");
    printMessage("observation_b");
    printMessage("observation_c");
    printMessage("researcher_notes");
    printMessage("");
    printMessage("Type 'read [filename]' to inspect a file.");

    siriusSpeaks("Someone didn't do their homework... are you going to fix the mess?");
},



assess: () => {
    if (investigationStage !== 0) {
    printMessage("ERROR: INVESTIGATION ALREADY ACTIVE.");
    printMessage("Complete the current investigation first.");
    return;
}
investigationStage = 1;
calculationAttempts = 0;
    printMessage("");
    printMessage("========================================");
    printMessage("CASE 001: VESPER-9");
    printMessage("========================================");
    printMessage("");
    printMessage("INCIDENT CLASSIFICATION: UNRESOLVED");
    printMessage("SYSTEM CONCLUSION: HIGH-VELOCITY RECESSION");
    printMessage("RESEARCHER CONCLUSION: DISPUTED");
    printMessage("");
    printMessage("INVESTIGATOR ACTION REQUIRED.");
    printMessage("");
    printMessage("The original classification has been, uhh...");
    printMessage("challenged.");
    printMessage("");
    printMessage("Two verification records are missing.");
    printMessage("");
    printMessage("RECORD 01: SPECTRAL ANALYSIS");
    printMessage("RECORD 02: PHYSICAL INTERPRETATION");
    printMessage("");
    printMessage("Restoration protocol initiated.");

    siriusSpeaks("Oh, are you questioning the facility's intelligence? You better be really smart. It's gonna test you!");
},



answer: () => {
    if (investigationStage === 0) {
        printMessage("ERROR: NO ACTIVE INVESTIGATION.");
        printMessage("Type 'assess' to begin.");
        return;
    }

    if (investigationStage === 1) {
        printMessage("RECORD 01: SPECTRAL ANALYSIS");
        printMessage("");
        printMessage("Reference wavelength: 500.000 nm");
        printMessage("Observed wavelength: 500.106 nm");
        printMessage("Recorded redshift: [CORRUPTED]");
        printMessage("");
        printMessage("Restore the missing value.");
        printMessage("Enter your calculation:");
    }
},



};


form.addEventListener("submit", (event) => {
    event.preventDefault();

    const command = input.value.trim().toLowerCase();

    if (!command) return;

    printMessage("investigator@cosmos:~$ " + command);

    const parts = command.split(/\s+/);
    const commandName = parts[0];
    if (command === "give up") {
    commands.giveup();
    input.value = "";
    return;
}
    const argument = parts.slice(1).join(" ");

    if (commandName === "read") {
        if (!argument) {
            printMessage("ERROR: SPECIFY A FILE NAME.");
        } else {
            readResearchFile(argument);
        }
} else if (
    (investigationStage === 1 || investigationStage === 2) &&
    !commands[commandName]
) {
    checkRedshiftAnswer(command);

} else if (commands[commandName]) {
    commands[commandName]();
} else {
        printMessage("UNKNOWN COMMAND. Type 'help' for assistance.");
    }

    input.value = "";
});


function checkRedshiftAnswer(answer) {
    if (investigationStage === 1) {
        const numericAnswer = Number(answer);

        if (!Number.isFinite(numericAnswer)) {
            printMessage("INVALID ENTRY.");
            printMessage("NUMERICAL VALUE REQUIRED.");
            return;
        }

        if (Math.abs(numericAnswer - 0.000212) < 0.000000001) {
            printMessage("RECORD 01: RESTORATION SUCCESSFUL.");
            printMessage("REDSHIFT VALUE VERIFIED: 0.000212");
            printMessage("");
            printMessage("RECORD 02: PHYSICAL INTERPRETATION");
printMessage("");
printMessage("The spectral displacement has been verified.");
printMessage("Its physical origin remains disputed.");
printMessage("");
printMessage("Determine the primary cause of the redshift.");
printMessage("Consult the available research files.");
printMessage("");
printMessage("Enter your conclusion:");

            investigationStage = 2;
            calculationAttempts = 0;
            interpretationAttempts = 0;
       } else {
    calculationAttempts++;

    printMessage("VERIFICATION FAILED.");
    printMessage("RECORDED VALUE DOES NOT MATCH.");

    if (calculationAttempts === 1) {
        siriusSpeaks("Hmm. Check which wavelength is observed and which one is the reference. Order matters.");

    } else if (calculationAttempts === 2) {
        siriusSpeaks("You've found the difference between the wavelengths. But are you finished calculating?");

    } else if (calculationAttempts === 3) {
        siriusSpeaks("Divide that difference by the reference wavelength. That's the redshift. And if you're completely stuck, you can type 'give up' and I'll tell you.");
    }
}

        return;
    }

    if (investigationStage === 2) {
    const normalizedAnswer = answer
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

    const acceptedAnswers = [
        "gravitational redshift",
        "gravity",
        "gravitational"
    ];

   if (acceptedAnswers.includes(normalizedAnswer)) {
    printMessage("RECORD 02: RESTORATION SUCCESSFUL.");
    printMessage("PRIMARY CAUSE: GRAVITATIONAL REDSHIFT");
    printMessage("");
    printMessage("BOTH VERIFICATION RECORDS RESTORED.");
    printMessage("");
    printMessage("INVESTIGATION COMPLETE.");
    printMessage("");
    printMessage("SEARCHING RESEARCHER ARCHIVE...");
    printMessage("");

    investigationStage = 3;

    setTimeout(() => {
        showResearcherLog();
    }, 1200);
} else {
    interpretationAttempts++;

    printMessage("VERIFICATION FAILED.");
    printMessage("INTERPRETATION NOT ACCEPTED.");

    if (interpretationAttempts === 1) {
        siriusSpeaks("The system seems awfully confident about that recession theory. I'd question its confidence.");
    } else if (interpretationAttempts === 2) {
        siriusSpeaks("Perhaps compare the radial velocity with the redshift you just calculated.");
     } else if (interpretationAttempts === 3) {
    siriusSpeaks("Think about what happens to light escaping from something with an extremely strong gravitational field. Still stuck? Type 'give up' and I'll tell you.");
    }
  }
    }
}


showWelcome();

// ===== SIRIUS ANIMATION =====

const siriusSprite = document.getElementById("sirius-sprite");

let siriusAnimationInterval = null;

const siriusFrames = [
    "assets/mascot/sirius/sirius-1.png",
    "assets/mascot/sirius/sirius-2.png",
    "assets/mascot/sirius/sirius-3.png",
    "assets/mascot/sirius/sirius-2.png"
];

function setSiriusTalking(isTalking) {

    clearInterval(siriusAnimationInterval);
    siriusAnimationInterval = null;

    if (!isTalking) {
        siriusSprite.src = "assets/mascot/sirius/sirius-rest.png";
        return;
    }

    let frameIndex = 0;

    siriusSprite.src = siriusFrames[frameIndex];

    siriusAnimationInterval = setInterval(() => {
        frameIndex = (frameIndex + 1) % siriusFrames.length;
        siriusSprite.src = siriusFrames[frameIndex];
    }, 220);
}

// ===== SIRIUS DIALOGUE =====

const siriusDialogue = document.getElementById("sirius-dialogue");
const siriusText = document.getElementById("sirius-text");
const siriusContinue = document.getElementById("sirius-continue");

function siriusSpeaks(message) {

    siriusText.textContent = message;

    siriusDialogue.hidden = false;

    setSiriusTalking(true);

    siriusContinue.focus();
}

siriusContinue.addEventListener("click", () => {

    siriusDialogue.hidden = true;

    setSiriusTalking(false);

});

siriusSpeaks("Nobody touched this terminal in a while. Try not to break anything that's not already broken.");

const researcherArchive = document.getElementById("researcher-archive");
const archiveText = document.getElementById("archive-text");
const archiveFragmentNumber = document.getElementById("archive-fragment-number");
const archiveContinue = document.getElementById("archive-continue");

const researcherLogs = [
`PERSONAL LOG: FRAGMENT 001

The investigator has made it further than
I expected.

To be fair, they're taking AP Physics 2
AND C in the same year. I mean, who does that?`,

`PERSONAL LOG: FRAGMENT 002

I never did finish explaining that
one particular theory.

I suspect they would disagree with
at least half of my calculations.

I'd prefer that!

What I wouldn't prefer is to wait in line
for cookies just for it to be a waste of time.

The line didn't move one bit...`,

`PERSONAL LOG: FRAGMENT 003

If this file has been recovered,
then someone has finally reached the end.

I hope it's the person I made this for...

I have something to ask them.
Something I've been meaning to ask
for quite some time...`
];

let currentLog = 0;

function showResearcherLog() {
    researcherArchive.hidden = false;

    archiveText.textContent = researcherLogs[currentLog];

    archiveFragmentNumber.textContent =
        `FRAGMENT 00${currentLog + 1} / 003`;

    archiveContinue.textContent =
        currentLog === researcherLogs.length - 1
            ? "ACCESS FINAL RECORD"
            : "CONTINUE";

    archiveContinue.focus();
}

archiveContinue.addEventListener("click", () => {
    currentLog++;

    if (currentLog < researcherLogs.length) {
        showResearcherLog();
    } else {
        researcherArchive.hidden = true;
        showResearcherReveal();
    }
});

function showResearcherReveal() {
    printMessage("");
    printMessage("========================================");
    printMessage("ARCHIVE IDENTITY VERIFICATION");
    printMessage("========================================");
    printMessage("");
    printMessage("RESEARCHER IDENTITY: CONFIRMED.");
    printMessage("");
    printMessage("ARCHIVE ACCESS GRANTED.");
    printMessage("");
    printMessage("RECOVERING FINAL MESSAGE...");

    setTimeout(() => {
        document.getElementById("confession-screen").hidden = false;
        document.getElementById("confession-screen").scrollIntoView({
            behavior: "smooth"
        });
    }, 1500);
}



// ===== ACCESSIBILITY: TEXT TO SPEECH =====

const speakButton = document.getElementById("speak-button");
const pauseButton = document.getElementById("pause-speech");
const resumeButton = document.getElementById("resume-speech");
const stopButton = document.getElementById("stop-speech");

const voiceSelect = document.getElementById("voice-select");
const hoverToggle = document.getElementById("hover-reading-toggle");

let availableVoices = [];
let selectedVoice = null;
let hoverReadingEnabled = false;


// LOAD AVAILABLE VOICES

function loadVoices() {
    availableVoices = window.speechSynthesis.getVoices();

    voiceSelect.innerHTML = "";

    availableVoices.forEach((voice, index) => {
        const option = document.createElement("option");

        option.value = index;
        option.textContent = `${voice.name} (${voice.lang})`;

        voiceSelect.appendChild(option);
    });

  const aaronIndex = availableVoices.findIndex(voice =>
    voice.name.toLowerCase().includes("aaron") &&
    voice.lang.toLowerCase() === "en-us"
);

if (aaronIndex !== -1) {
    voiceSelect.selectedIndex = aaronIndex;
    selectedVoice = availableVoices[aaronIndex];
} else {
    selectedVoice = availableVoices[voiceSelect.selectedIndex] || null;
}
}

loadVoices();

window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

voiceSelect.addEventListener("change", () => {
    selectedVoice = availableVoices[voiceSelect.value];
});


// SPEAK TEXT

function speakText(text) {
    if (!("speechSynthesis" in window)) return;

    if (!text || !text.trim()) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text.trim());

    if (selectedVoice) {
        speech.voice = selectedVoice;
        speech.lang = selectedVoice.lang;
    } else {
        speech.lang = "en-US";
    }

    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}


// READ CURRENT CONTENT

function getCurrentReadableContent() {

    const parts = [];

    const terminalOutput = document.getElementById("terminal-output");
    const siriusDialogue = document.getElementById("sirius-dialogue");
    const archive = document.getElementById("researcher-archive");
    const confession = document.getElementById("confession-screen");

    // Read ALL terminal messages.
    if (terminalOutput) {
        const terminalText = terminalOutput.innerText.trim();

        if (terminalText) {
            parts.push(terminalText);
        }
    }

    // Read Sirius if their dialogue is visible.
    if (!siriusDialogue.hidden) {
        const siriusText = document.getElementById("sirius-text").textContent.trim();

        if (siriusText) {
            parts.push(siriusText);
        }
    }

    // Read the researcher archive if it's visible.
    if (!archive.hidden) {
        const archiveText = document.getElementById("archive-text").textContent.trim();

        if (archiveText) {
            parts.push(archiveText);
        }
    }

    // Read the confession if it's visible.
    if (!confession.hidden) {
        const confessionText = confession.querySelector(".confession-content").innerText.trim();

        if (confessionText) {
            parts.push(confessionText);
        }
    }

    return parts.join("\n\n");
}

speakButton.addEventListener("click", () => {
    speakText(getCurrentReadableContent());
});

pauseButton.addEventListener("click", () => {
    window.speechSynthesis.pause();
});

resumeButton.addEventListener("click", () => {
    window.speechSynthesis.resume();
});

stopButton.addEventListener("click", () => {
    window.speechSynthesis.cancel();
});


// HOVER-TO-SPEAK

hoverToggle.addEventListener("click", () => {

    hoverReadingEnabled = !hoverReadingEnabled;

    hoverToggle.setAttribute("aria-pressed", hoverReadingEnabled);

    hoverToggle.textContent = hoverReadingEnabled
        ? "DISABLE HOVER READING"
        : "ENABLE HOVER READING";

    if (!hoverReadingEnabled) {
        window.speechSynthesis.cancel();
    }
});

// DETECT HOVER AND READ CONTENT
document.addEventListener("pointerover", (event) => {
    if (!hoverReadingEnabled) return;

    const target = event.target.closest(
        "p, h1, h2, h3, button, label, summary, input, audio, pre"
    );

    if (!target) return;

    if (target.contains(event.relatedTarget)) return;

    // Ignore hidden content.
    if (target.closest("[hidden]")) return;

    const text =
        target.dataset.speak ||
        target.getAttribute("aria-label") ||
        target.innerText ||
        target.textContent ||
        target.getAttribute("placeholder");

    if (text && text.trim()) {
        speakText(text);
    }
});

// ALSO SUPPORT KEYBOARD NAVIGATION

document.addEventListener("focusin", (event) => {
    if (!hoverReadingEnabled) return;

    const target = event.target.closest("[data-speak]");
    if (!target) return;

    const text = target.dataset.speak || target.innerText || target.textContent;

    if (text.trim()) {
        speakText(text);
    }
});
