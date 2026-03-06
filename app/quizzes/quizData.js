export const quizTracks = {
  theory: {
    title: "Theory Quiz",
    icon: "book",
    description:
      "Core road-theory recall with scenario-focused questions and exam-style explanations.",
    questions: [
      {
        id: "theory-1",
        prompt: "What is the safest first action before changing lanes?",
        options: [
          "Check mirrors and blind spot",
          "Accelerate aggressively",
          "Steer immediately",
          "Turn off headlights",
        ],
        answer: 0,
        explanation:
          "Lane changes begin with observation: mirror check plus blind-spot confirmation.",
      },
      {
        id: "theory-2",
        prompt: "At a yellow signal, what should a driver generally do?",
        options: [
          "Prepare to stop safely if practical",
          "Increase speed to cross quickly",
          "Reverse and retry",
          "Ignore pedestrian activity",
        ],
        answer: 0,
        explanation:
          "A yellow signal warns the phase is ending; safe stopping is preferred where possible.",
      },
      {
        id: "theory-3",
        prompt: "What does this dashboard warning indicate?",
        image:
          "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Engine management alert",
          "Seat adjustment mode",
          "Window lock active",
          "Cruise control setpoint",
        ],
        answer: 0,
        explanation:
          "Engine warning lights indicate an engine or emission-control issue requiring diagnosis.",
      },
      {
        id: "theory-4",
        prompt: "Why is keeping a following distance important?",
        options: [
          "It provides reaction and braking space",
          "It reduces fuel only at night",
          "It disables ABS interventions",
          "It shortens lane width",
        ],
        answer: 0,
        explanation:
          "A safe gap gives time to respond to sudden hazards and reduces collision risk.",
      },
      {
        id: "theory-5",
        prompt: "What is the main goal of defensive driving?",
        options: [
          "Predict and avoid potential hazards",
          "Reach destination in minimum time",
          "Stay in the fastest lane always",
          "Drive close to others for control",
        ],
        answer: 0,
        explanation:
          "Defensive driving emphasizes anticipation, risk reduction, and proactive decisions.",
      },
      {
        id: "theory-6",
        prompt: "In rain, braking distance is usually:",
        options: [
          "Longer than dry-road braking distance",
          "Shorter than dry-road braking distance",
          "Exactly the same",
          "Unrelated to tire condition",
        ],
        answer: 0,
        explanation:
          "Reduced tire-road friction on wet surfaces increases stopping distance.",
      },
      {
        id: "theory-7",
        prompt: "This scene best reminds drivers to prioritize what?",
        image:
          "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Visibility and speed moderation",
          "Aggressive overtaking",
          "Late braking entry",
          "Ignoring lane markings",
        ],
        answer: 0,
        explanation:
          "Lower visibility conditions require speed adjustment and stronger observation discipline.",
      },
      {
        id: "theory-8",
        prompt: "What should be completed before starting any trip?",
        options: [
          "Seat, mirrors, and belt setup",
          "Horn testing for one minute",
          "Headlight high beam only",
          "Immediate acceleration",
        ],
        answer: 0,
        explanation:
          "Foundational setup improves control and awareness from the first movement.",
      },
      {
        id: "theory-9",
        prompt: "At a pedestrian crossing, the correct behavior is:",
        options: [
          "Slow down and yield as required",
          "Sound horn to clear the crossing",
          "Maintain speed if late",
          "Overtake near the crossing",
        ],
        answer: 0,
        explanation:
          "Pedestrian areas require immediate speed control and strict right-of-way compliance.",
      },
      {
        id: "theory-10",
        prompt: "Why are frequent mirror checks recommended?",
        options: [
          "To maintain a live awareness bubble",
          "To improve radio reception",
          "To reduce tire wear directly",
          "To lock steering angle",
        ],
        answer: 0,
        explanation:
          "Mirror rhythm keeps drivers informed about rear and side traffic changes.",
      },
    ],
  },
  "road-signs": {
    title: "Road Signs Quiz",
    icon: "sign",
    description:
      "Warning, regulatory, and informatory signs with interpretation and priority logic.",
    questions: [
      {
        id: "sign-1",
        prompt: "A triangular sign with red border generally means:",
        image:
          "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Warning/caution",
          "Mandatory speed increase",
          "Parking available",
          "Road information only",
        ],
        answer: 0,
        hint: "Triangles are mostly used to alert hazards ahead.",
        explanation:
          "Triangular red-bordered signs are warning signs used to alert the driver.",
      },
      {
        id: "sign-2",
        prompt: "A circular red-bordered speed sign indicates:",
        image:
          "https://images.unsplash.com/photo-1504198266285-165a651c5f04?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Maximum legal speed limit",
          "Recommended scenic route",
          "Parking direction",
          "Bus-only corridor",
        ],
        answer: 0,
        hint: "Circular regulatory signs enforce legal compliance.",
        explanation:
          "A circular sign with red border and number marks the maximum permitted speed.",
      },
      {
        id: "sign-3",
        prompt: "Identify this category of sign:",
        image:
          "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Informative guidance sign",
          "Engine warning light",
          "Vehicle dashboard icon",
          "Temporary construction permit",
        ],
        answer: 0,
        hint: "Blue and green guidance signs normally provide route information.",
        explanation:
          "Informative signs guide drivers to destinations, services, and directions.",
      },
      {
        id: "sign-4",
        prompt: "What should you do at a STOP sign?",
        image:
          "https://images.unsplash.com/photo-1570631119739-7050f2f7f6e1?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Make a complete stop and re-check traffic",
          "Slow slightly and continue",
          "Proceed if no horn is heard",
          "Ignore at night",
        ],
        answer: 0,
        hint: "The wheel must stop rolling at the line.",
        explanation:
          "A STOP sign requires a complete halt and fresh observation before moving.",
      },
      {
        id: "sign-5",
        prompt: "A 'No Entry' sign means:",
        image:
          "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Vehicles cannot enter that direction",
          "Only bikes may enter",
          "Entry is paid",
          "Entry allowed after sunset",
        ],
        answer: 0,
        hint: "Red circle with white bar indicates prohibition.",
        explanation:
          "No Entry signs prohibit vehicles from entering that lane or road direction.",
      },
      {
        id: "sign-6",
        prompt: "A blue service sign usually indicates:",
        image:
          "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Facilities like fuel, parking, or hospital",
          "Mandatory u-turn",
          "Road closure warning",
          "Bridge load limit",
        ],
        answer: 0,
        hint: "Service signs point to amenities and facilities.",
        explanation:
          "Blue service signs direct drivers to helpful facilities like parking or fuel.",
      },
      {
        id: "sign-7",
        prompt: "This image most likely represents:",
        image:
          "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Intersection warning and traffic control",
          "Vehicle lighting panel",
          "Engine bay layout",
          "Parking payment system",
        ],
        answer: 0,
        hint: "Focus on junction and sign control context.",
        explanation:
          "The scene represents a controlled sign environment near an intersection.",
      },
      {
        id: "sign-8",
        prompt: "When multiple signs appear together, priority is based on:",
        image:
          "https://images.unsplash.com/photo-1504198266285-165a651c5f04?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Mandatory/regulatory hierarchy first",
          "Color brightness only",
          "Roadside advertisement size",
          "Vehicle type preference",
        ],
        answer: 0,
        hint: "Legal/mandatory signs override general guidance signs.",
        explanation:
          "Regulatory and mandatory signs take precedence over advisory information.",
      },
      {
        id: "sign-9",
        prompt: "A flashing amber signal at junction generally means:",
        image:
          "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Proceed carefully after yielding",
          "Stop and wait indefinitely",
          "Ignore all right-of-way rules",
          "Accelerate through junction",
        ],
        answer: 0,
        hint: "Amber flashing asks for caution, not full signal control.",
        explanation:
          "Flashing amber requires caution and yielding as needed before proceeding.",
      },
      {
        id: "sign-10",
        prompt: "School-zone warning signs require drivers to:",
        image:
          "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Reduce speed and increase vigilance",
          "Use horn repeatedly",
          "Overtake slow vehicles",
          "Ignore pedestrian movement",
        ],
        answer: 0,
        hint: "Children can enter roadway unexpectedly.",
        explanation:
          "School zones require lower speed and high awareness for child safety.",
      },
      {
        id: "sign-11",
        prompt: "A one-way sign primarily informs that:",
        image:
          "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Traffic movement is allowed only in one direction",
          "Parking is free all day",
          "Only emergency vehicles can pass",
          "Road is closed for maintenance",
        ],
        answer: 0,
        hint: "Arrow direction indicates permitted flow direction.",
        explanation:
          "One-way signs regulate directional flow and prevent opposing traffic conflict.",
      },
      {
        id: "sign-12",
        prompt: "At a pedestrian crossing sign, your priority is to:",
        image:
          "https://images.unsplash.com/photo-1520358889630-b0be95ba1641?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Yield to pedestrians and control speed",
          "Overtake quickly before crossing",
          "Continue without reducing speed",
          "Rely only on horn warning",
        ],
        answer: 0,
        hint: "Crosswalk safety always comes first.",
        explanation:
          "Pedestrian crossing signs require yielding and speed control for safe passage.",
      },
    ],
  },
  "vehicle-parts-lights": {
    title: "Vehicle Parts & Lights Quiz",
    icon: "light",
    description:
      "Component identification, maintenance checks, and proper interior/exterior light usage.",
    questions: [
      {
        id: "parts-1",
        prompt: "The primary function of the radiator is:",
        options: [
          "To cool engine temperature",
          "To increase cabin volume",
          "To lock wheel alignment",
          "To store brake fluid only",
        ],
        answer: 0,
      },
      {
        id: "parts-2",
        prompt: "Brake lights are used to:",
        options: [
          "Warn following traffic during deceleration",
          "Signal a lane merge only",
          "Illuminate dashboard switches",
          "Activate cabin AC",
        ],
        answer: 0,
      },
      {
        id: "parts-3",
        prompt: "Identify this component group:",
        image:
          "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Engine and transmission assembly",
          "Windshield washer kit",
          "Cabin sound system",
          "Seat mounting bracket",
        ],
        answer: 0,
      },
      {
        id: "parts-4",
        prompt: "Fog lights should primarily be used when:",
        options: [
          "Visibility is significantly reduced",
          "Road is fully clear",
          "Parking indoors",
          "Radio signal is weak",
        ],
        answer: 0,
      },
      {
        id: "parts-5",
        prompt: "A battery warning light often points to:",
        options: [
          "Charging system fault",
          "Low tire pressure",
          "High cabin humidity",
          "Door lock issue",
        ],
        answer: 0,
      },
      {
        id: "parts-6",
        prompt: "Headlights are most critical for:",
        options: [
          "Forward visibility and being seen",
          "Increasing horn volume",
          "Engine cooling",
          "Lane width expansion",
        ],
        answer: 0,
      },
      {
        id: "parts-7",
        prompt: "This light cluster is an example of:",
        image:
          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Exterior lighting system",
          "Interior infotainment unit",
          "Dashboard fuel map",
          "Steering assistance computer",
        ],
        answer: 0,
      },
      {
        id: "parts-8",
        prompt: "Daily pre-drive checks should include:",
        options: [
          "Lights, tires, and warning indicators",
          "Only windshield shape",
          "Only seat color",
          "Only horn loudness",
        ],
        answer: 0,
      },
    ],
  },
  "model-town-board": {
    title: "Model Town Board Quiz",
    icon: "board",
    description:
      "Simulation strategy for intersections, roundabouts, parking zones, and lane discipline.",
    questions: [
      {
        id: "board-1",
        prompt: "Before entering a simulation junction, first step is to:",
        options: [
          "Scan all approaches and signal states",
          "Accelerate to clear quickly",
          "Switch lanes mid-entry",
          "Ignore pedestrian lines",
        ],
        answer: 0,
      },
      {
        id: "board-2",
        prompt: "Roundabout entry should be based on:",
        options: [
          "Safe gap selection and lane commitment",
          "Horn timing only",
          "Immediate right turn",
          "Random exit selection",
        ],
        answer: 0,
      },
      {
        id: "board-3",
        prompt: "This board view emphasizes:",
        image:
          "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Spatial planning and hazard mapping",
          "Fuel gauge diagnostics",
          "License photo capture",
          "Seat calibration",
        ],
        answer: 0,
      },
      {
        id: "board-4",
        prompt: "In parallel parking drills, key success factor is:",
        options: [
          "Reference-point timing with slow steering",
          "High speed reverse entry",
          "No mirror checks",
          "Late indicator usage",
        ],
        answer: 0,
      },
      {
        id: "board-5",
        prompt: "At pedestrian-heavy nodes, best practice is:",
        options: [
          "Lower speed and prioritize crossing safety",
          "Maintain lane speed to avoid delay",
          "Overtake near crosswalk",
          "Ignore side-view checks",
        ],
        answer: 0,
      },
      {
        id: "board-6",
        prompt: "Session review after each drill helps to:",
        options: [
          "Identify repeat errors and improve decisions",
          "Skip next module automatically",
          "Disable feedback loops",
          "Remove road constraints",
        ],
        answer: 0,
      },
      {
        id: "board-7",
        prompt: "This scenario image most likely tests:",
        image:
          "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=1200&q=80",
        options: [
          "Signalized lane control and merge timing",
          "Dashboard warning reset",
          "Audio system setup",
          "Fuel refill process",
        ],
        answer: 0,
      },
      {
        id: "board-8",
        prompt: "Rush-mode simulations prioritize:",
        options: [
          "Fast yet safe decisions under time pressure",
          "Disabling signal use",
          "Skipping observation checks",
          "Driving without lane markings",
        ],
        answer: 0,
      },
    ],
  },
};

const minimumQuestionCount = 20;
const fallbackRoadSignImage =
  "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1200&q=80";

function normalizeQuestions(questions, minimumCount, ensureImage = false) {
  const base = questions.map((question, index) => ({
    ...question,
    id: question.id || `question-${index + 1}`,
    image: ensureImage
      ? question.image || fallbackRoadSignImage
      : question.image,
  }));

  if (base.length >= minimumCount) {
    return base;
  }

  const expanded = [...base];
  let index = 0;

  while (expanded.length < minimumCount) {
    const source = base[index % base.length];
    const nextNumber = expanded.length + 1;
    expanded.push({
      ...source,
      id: `${source.id}-extra-${nextNumber}`,
      image: ensureImage ? source.image || fallbackRoadSignImage : source.image,
    });
    index += 1;
  }

  return expanded;
}

for (const [trackKey, trackValue] of Object.entries(quizTracks)) {
  const needsImage = trackKey === "road-signs";
  trackValue.questions = normalizeQuestions(
    trackValue.questions,
    minimumQuestionCount,
    needsImage,
  );
}

export function getQuizTrack(track) {
  return quizTracks[track];
}
