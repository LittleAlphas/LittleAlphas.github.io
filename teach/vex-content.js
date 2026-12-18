// VEX IQ (2nd gen) — every official STEM Lab lesson, written for a STEM teacher who has never taught VEX IQ.
// Plain words, no assumed knowledge. Lesson lists and slugs verified against education.vex.com (Dec 2026).
(function(root){
const BASE="https://education.vex.com/stemlabs/iq/";
// block-HTML helpers (same classes the hub's Code Viewer uses)
const hat=t=>`<div class="bk hat">${t}</div>`, mo=t=>`<div class="bk mo">${t}</div>`, ct=(t,inner,els)=>`<div class="bk ct">${t}<div class="in">${inner}</div>${els?`else<div class="in">${els}</div>`:""}</div>`, se=t=>`<span class="bk se">${t}</span>`, wrap=b=>`<div class="cv-b">${b}</div>`;
const k=t=>`<span class="k">${t}</span>`, f=t=>`<span class="f">${t}</span>`, m=t=>`<span class="m">${t}</span>`;

// ---- shared programs ----
const DRIVE_BLK = wrap(hat("when started")+mo("drive <i>forward</i> for <i>200</i> mm ▸")+mo("turn <i>right</i> for <i>90</i> degrees ▸")+mo("drive <i>forward</i> for <i>200</i> mm ▸"));
const DRIVE_PY = `${k("from")} vex ${k("import")} *
brain = Brain()
left_motor = Motor(Ports.PORT1, 1.0, False)
right_motor = Motor(Ports.PORT6, 1.0, True)
drivetrain = DriveTrain(left_motor, right_motor, 200, 173, 76, MM)

${m("# when started")}
${k("def")} ${f("when_started1")}():
    drivetrain.drive_for(FORWARD, 200, MM)
    drivetrain.turn_for(RIGHT, 90, DEGREES)
    drivetrain.drive_for(FORWARD, 200, MM)

when_started1()`;
const SQUARE_BLK = wrap(hat("when started")+mo("set drive velocity to <i>40</i> %")+ct("repeat <i>4</i>", mo("drive <i>forward</i> for <i>300</i> mm ▸")+mo("turn <i>right</i> for <i>90</i> degrees ▸")));
const SQUARE_PY = `${k("def")} ${f("when_started1")}():
    drivetrain.set_drive_velocity(40, PERCENT)
    ${k("for")} repeat_count ${k("in")} range(4):
        drivetrain.drive_for(FORWARD, 300, MM)
        drivetrain.turn_for(RIGHT, 90, DEGREES)

when_started1()`;
const DIST_BLK = wrap(hat("when started")+mo("set drive velocity to <i>30</i> %")+mo("drive <i>forward</i>")+mo("wait until "+se("Distance3 object distance in mm &lt; <i>100</i>"))+mo("stop driving")+mo("drive <i>forward</i> for <i>150</i> mm ▸"));
const DIST_PY = `distance_3 = Distance(Ports.PORT3)

${k("def")} ${f("when_started1")}():
    drivetrain.set_drive_velocity(30, PERCENT)
    drivetrain.drive(FORWARD)
    ${k("while not")} distance_3.object_distance(MM) < 100:
        wait(20, MSEC)
    drivetrain.stop()
    drivetrain.drive_for(FORWARD, 150, MM)

when_started1()`;
const OPT_BLK = wrap(hat("when started")+mo("set <i>Optical4</i> light <i>on</i>")+ct("forever", ct("if "+se("Optical4 color is <i>red</i> ?")+" then", mo("drive <i>forward</i> for <i>150</i> mm ▸")+mo("set <i>TouchLED5</i> color to <i>green</i>"), mo("turn <i>right</i> for <i>30</i> degrees ▸"))));
const OPT_PY = `optical_4 = Optical(Ports.PORT4)
touchled_5 = Touchled(Ports.PORT5)

${k("def")} ${f("when_started1")}():
    optical_4.set_light(LedStateType.ON)
    ${k("while")} True:
        ${k("if")} optical_4.color() == Color.RED:
            drivetrain.drive_for(FORWARD, 150, MM)
            touchled_5.set_color(Color.GREEN)
        ${k("else")}:
            drivetrain.turn_for(RIGHT, 30, DEGREES)
        wait(5, MSEC)

when_started1()`;
const CLAW_BLK = wrap(hat("when started")+mo("drive <i>forward</i> for <i>250</i> mm ▸")+mo("spin <i>ClawMotor</i> <i>forward</i> for <i>90</i> degrees ▸")+mo("spin <i>ArmMotor</i> <i>forward</i> for <i>180</i> degrees ▸")+mo("turn <i>left</i> for <i>90</i> degrees ▸")+mo("drive <i>forward</i> for <i>250</i> mm ▸")+mo("spin <i>ClawMotor</i> <i>reverse</i> for <i>90</i> degrees ▸"));
const CLAW_PY = `claw_motor = Motor(Ports.PORT10, False)
arm_motor = Motor(Ports.PORT11, False)

${k("def")} ${f("when_started1")}():
    drivetrain.drive_for(FORWARD, 250, MM)
    claw_motor.spin_for(FORWARD, 90, DEGREES)   ${m("# close")}
    arm_motor.spin_for(FORWARD, 180, DEGREES)   ${m("# lift")}
    drivetrain.turn_for(LEFT, 90, DEGREES)
    drivetrain.drive_for(FORWARD, 250, MM)
    claw_motor.spin_for(REVERSE, 90, DEGREES)   ${m("# open")}

when_started1()`;
const CLAWOPT_BLK = wrap(hat("when started")+mo("set <i>Optical</i> light <i>on</i>")+ct("repeat until "+se("Optical color is <i>red</i> ?"), mo("drive <i>forward</i> for <i>50</i> mm ▸"))+mo("stop driving")+mo("spin <i>ClawMotor</i> <i>forward</i> for <i>90</i> degrees ▸")+mo("spin <i>ArmMotor</i> <i>forward</i> for <i>120</i> degrees ▸")+mo("turn <i>right</i> for <i>180</i> degrees ▸"));
const CLAWOPT_PY = `${k("def")} ${f("when_started1")}():
    optical.set_light(LedStateType.ON)
    ${k("while not")} optical.color() == Color.RED:
        drivetrain.drive_for(FORWARD, 50, MM)
    drivetrain.stop()
    claw_motor.spin_for(FORWARD, 90, DEGREES)
    arm_motor.spin_for(FORWARD, 120, DEGREES)
    drivetrain.turn_for(RIGHT, 180, DEGREES)

when_started1()`;
const CTRL_BLK = wrap(hat("when started")+ct("forever", ct("if "+se("Controller button <i>L up</i> pressed?")+" then", mo("spin <i>ArmMotor</i> <i>forward</i>"), ct("if "+se("Controller button <i>L down</i> pressed?")+" then", mo("spin <i>ArmMotor</i> <i>reverse</i>"), mo("stop <i>ArmMotor</i>")))));
const CTRL_PY = `controller = Controller()

${k("def")} ${f("when_started1")}():
    ${k("while")} True:
        ${k("if")} controller.buttonLUp.pressing():
            arm_motor.spin(FORWARD)
        ${k("elif")} controller.buttonLDown.pressing():
            arm_motor.spin(REVERSE)
        ${k("else")}:
            arm_motor.stop()
        wait(5, MSEC)

when_started1()`;
const BUMP_BLK = wrap(hat("when started")+ct("forever", ct("if "+se("Bumper7 pressed?")+" then", mo("set <i>TouchLED8</i> color to <i>red</i>")+mo("stop driving")+mo("wait <i>3</i> seconds"), mo("set <i>TouchLED8</i> color to <i>green</i>"))));
const BUMP_PY = `bumper_7 = Bumper(Ports.PORT7)
touchled_8 = Touchled(Ports.PORT8)

${k("def")} ${f("when_started1")}():
    ${k("while")} True:
        ${k("if")} bumper_7.pressing():
            touchled_8.set_color(Color.RED)   ${m("# frozen!")}
            drivetrain.stop()
            wait(3, SECONDS)
        ${k("else")}:
            touchled_8.set_color(Color.GREEN)
        wait(5, MSEC)

when_started1()`;
const NOCODE = {note:"No VEXcode project this lesson. Students drive with the Controller using the <strong>Driver Control</strong> program that is already on the Brain (Brain → Programs → Driver Control). Nothing to download."};
const CONCL = {note:"No robot code this lesson — it's a reflection and careers lesson. Have VEXcode open only if students want to show their programs."};

// ---- generic text the lessons share (kept short so each lesson can say what is different) ----
const VOC56="input, output, sequence, repeat, sensor, motor, degrees, autonomous, driver control";
const VOC78="input, output, algorithm, condition, loop, variable, sensor, autonomous, iterate, debug";
const RUN_BUILD=(model,site)=>[["0–5","Hook. Show the competition video from the lesson page. Ask: what will the robot need to do?","\"What would make a robot good at this game?\""],["5–10","Hand out kits. Pairs: builder reads the instructions, partner finds parts; swap every 10 minutes.",""],["10–45","Build the "+model+" from the instructions. Walk the room; check both wheels turn freely at step 15 and that every cable clicks.",""],["45–55","Turn the Brain on, name it, pair the Controller (tether cable once). Drive it 1 metre with Driver Control.","\"Does it go straight? If not, swap the two motor cables.\""],["55–60","Engineering notebook: one sentence — what was hardest? Models stay built, in the tray, labelled.",""],["Length","Plan one 60-minute lesson, or two 45s if your class has never built with VEX IQ.",""]];
const RUN_CODE=(stageA,stageB,chal)=>[["0–5","Hook. Explainer on the board. Say the three beats: sense → decide → act.","\"What is the robot deciding today?\""],["5–10","Open VEXcode IQ, open last lesson's project or a new one. Devices → check the drivetrain and today's sensor are there.",""],["10–25","Stage A: "+stageA+" Every pair runs it once before anyone moves on.",""],["25–40","Stage B: "+stageB,"\"Which beat is broken — sensing, deciding or acting?\""],["40–52","Challenge: "+chal+" Two attempts, best score counts; write both in the notebook.",""],["52–57","Exit ticket (2 questions). Collect — that's your evidence.",""],["57–60","Save project with the pair's name. Robots on charge if the Brain shows one bar.",""],["Length","One 60-minute lesson; the challenge can run again next lesson as a warm-up.",""]];
const RUN_COMP=(game)=>[["0–5","Set up the field. Teams check battery, Controller pairing, program slot.",""],["5–15","Practice heat: each team one 60-second run of "+game+". No scores yet.","\"What's one thing you'll change before the real run?\""],["15–40","Competition: two heats per team, 60 seconds each. Scorer at the field with the rubric sheet; the queue works on strategy in notebooks.",""],["40–50","Finals or re-run for the top three; everyone else scores and referees.",""],["50–58","Debrief with the lesson's reflection questions. Each team: one thing that worked, one they'd change.",""],["58–60","Notebook entries collected. Robots stay built for the Conclusion lesson.",""],["Length","One 60-minute lesson. With 8+ teams, run the heats over two lessons.",""]];
const RUN_CONCL=[["0–10","Teams replay one match from memory: what was the plan, what happened?",""],["10–25","Careers: open the lesson's Career Connections page. Pairs pick one career and write how it uses what they just did.","\"Where in a real job do people plan, test and improve like this?\""],["25–45","Reflection questions from the lesson in the engineering notebook — full sentences.",""],["45–55","Peer assessment: one glow, one grow for another team.",""],["55–60","Collect notebooks. Mark the rubric from notebooks + the competition video you took.",""],["Length","One 45–60 minute lesson.",""]];
const TRB_BUILD=["Robot drives in a curve or backwards: the two drive motors are swapped or one is upside down — compare with the picture on the last build step.","A wheel rubs: the shaft is pushed in too far or a spacer is missing; pull the wheel out one click.","Controller doesn't drive: it isn't paired — connect the tether cable between Controller and Brain once, then unplug it."];
const TRB_CODE=["Nothing happens when Run is pressed: look at the Brain screen — is it showing your program's name? If not, download again (Download, not just Run).","Robot turns too far / not far enough: lower turn velocity to 30 % and use degrees, not seconds; carpet and tiles differ, so re-measure.","Blocks greyed out or missing: the device isn't in Devices (top right) — add Drivetrain or the sensor and set the ports."];
const TRB_SENSOR=(s)=>["The "+s+" gives wrong values: check it live on the Brain (Devices screen) before blaming the program; move it closer / square-on.","Program ignores the sensor: the if-block is outside the forever loop, so it only checks once. Put the if inside forever.","Works on the desk, fails on the field: light and distance differ — test on the field, where the match happens."];

const U = {};  // units
U["Cube Collector"]={url:BASE+"cube-collector",build:"Clawbot (2nd gen)",band:"5–6",focus:"Competition",
 summary:"Students learn the difference between driving a robot (driver control) and the robot driving itself from a program (autonomous), then do both to sort and stack cubes.",
 need:"Per pair: 1 Education Kit built as the Clawbot, Controller, a device with VEXcode IQ. For the class: the Cube Collector field layout (tape on the floor is fine) and blue + green cubes from the kits.",
 lessons:[
  {n:1,name:"Introduction",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"Meet the game, build the Clawbot, pair the Controller and drive it for the first time. No code yet.",
   do:"Pairs build the Clawbot from the instructions, turn the Brain on, pair the Controller and drive.",
   know:["The Clawbot is a driving base with an arm and a claw. Four motors: two drive, one arm, one claw. It's the robot for the whole unit — keep it built.","'Driver control' means a person drives with the Controller. A Driver Control program is already on the Brain — you don't need to write one.","Pairing the Controller: plug the short tether cable between Controller and Brain once, wait for the icon, unplug. It stays paired."],
   mistakes:["Students build fast and skip the step where the two drive motors face opposite ways — the robot then spins instead of driving straight.","Cables pushed in but not clicked. Every cable makes a click at both ends."],
   sense:"Nothing yet — today the human is the sensor.",decide:"The driver decides; the robot only obeys.",act:"Four motors: two wheels, the arm, the claw.",
   real:"Warehouse robots at Amazon-style depots are 'teleoperated' (driven remotely) before anyone trusts them to be autonomous — the same order this unit uses.",
   stem:"Simple machines in the arm (a lever) and claw (gears). Why the arm needs a geared motor: torque versus speed.",vocab:VOC56,
   quiz:[["What does 'driver control' mean?","A person drives the robot with the Controller; the robot doesn't decide anything.",["A person drives with the Controller","The robot follows its own program","The teacher controls all robots","The Brain drives itself"]],["Which program drives the Clawbot in this lesson?","The Driver Control program already on the Brain — no coding needed today.",["Driver Control, already on the Brain","A Python program students write","A Blocks program from VEXcode","None — it's unplugged"]],["How many motors does the Clawbot use?","Two drive, one arm, one claw.",["4","2","1","6"]]],
   code:NOCODE,run:RUN_BUILD("Clawbot","Cube Collector"),trouble:TRB_BUILD,exit:["Name the four things the four motors move.","What is the difference between driver control and autonomous?"]},
  {n:2,name:"Driver Control",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"Drive the Clawbot to pick up, carry and stack cubes using the Driver Control program, then race the clock in the Speed Stack challenge.",
   do:"Pairs practise picking up and stacking cubes with the Controller, then time themselves.",
   know:["The Controller's two joysticks drive; the shoulder buttons move the arm and claw. Let students discover which is which — it takes 2 minutes.","Stacking is slow and fiddly on purpose: it's the skill the game rewards, and it sets up the question 'could code do this better?'","Swap driver and spotter every 3 minutes, or one student does all the driving."],
   mistakes:["Driving at full speed into the cubes. Say 'half stick' — slow is faster when stacking.","Arm lowered onto the cube from above instead of approaching from the side."],
   sense:"The driver's eyes.",decide:"The driver's hands on the sticks.",act:"Drive motors, arm, claw.",
   real:"Crane and excavator operators learn exactly this: slow, deliberate control of a machine with several joints at once.",
   stem:"Reaction time and hand–eye coordination; measuring time and counting stacked cubes as data.",vocab:VOC56,
   quiz:[["Why practise driving slowly?","Stacking needs precision; full speed knocks the stack over.",["Precision beats speed when stacking","It saves battery","The rules require it","The Controller only works slowly"]],["What's a good way to involve both students?","Rotate driver and spotter on a timer.",["Rotate driver/spotter every few minutes","One drives all lesson","Both hold the Controller","Spotter does the notebook only"]],["What moves the arm?","Buttons on the Controller (not the joysticks) in Driver Control.",["Controller buttons","The joysticks","A VEXcode program","It moves by itself"]]],
   code:NOCODE,run:RUN_CODE("every pair stacks 2 cubes with the Controller.","Speed Stack: stack 3 cubes in the goal as fast as possible; spotter times it.","beat your own time by 10 seconds; write both times down."),trouble:TRB_BUILD,exit:["What did you change to stack faster?","Which part of the task would be easier for a program than for a person?"]},
  {n:3,name:"Coding for Autonomous Movements",time:"60 min",hw:["brain","motor4"],
   blurb:"First VEXcode project: plan a path on the field, then code the Clawbot to drive and turn it on its own — 'autonomous'.",
   do:"Pairs set up the drivetrain in VEXcode IQ, write drive-for / turn-for blocks and complete the Coding for Cubes path.",
   know:["Autonomous = the robot runs a program with nobody touching the Controller. You download the program to the Brain, then press Run on the Brain.","In VEXcode IQ the first step is Devices (top right) → add Drivetrain with the two drive-motor ports. Without it there are no drive blocks.","Use millimetres for distance and degrees for turns. The field is marked so students can measure before they code."],
   mistakes:["Students guess distances instead of measuring. Hand out a ruler per pair.","Turns coded in seconds. Insist on degrees — they repeat exactly."],
   sense:"The motors count how far they've turned.",decide:"The program's sequence of moves is the plan.",act:"Drive for, turn for.",
   real:"A robot vacuum or a farm tractor on GPS follows a planned path — a sequence of moves, like this program.",
   stem:"Measuring length and angle; wheel circumference → distance per rotation; the idea of an algorithm as a sequence.",vocab:VOC56,
   quiz:[["Where do you add the drivetrain in VEXcode IQ?","Devices (top right) → + → Drivetrain, set the two motor ports.",["Devices → + → Drivetrain","File → New","On the Brain's settings","In the Controller menu"]],["'turn for 90 degrees' vs 'turn for 1 second' — why degrees?","Degrees repeat exactly; seconds change with battery level and floor.",["Degrees repeat the same every run","Seconds are more accurate","Degrees are faster","No difference"]],["What does 'autonomous' mean here?","The robot runs its program without anyone using the Controller.",["Runs its program on its own","Driven with the Controller","Controlled by the teacher's laptop","Works without a battery"]]],
   code:{blocks:DRIVE_BLK,py:DRIVE_PY,note:"Stage A is these three blocks. Stage B: add more moves to reach the cube. Open Code Viewer so the Python appears beside the blocks."},
   run:RUN_CODE("drive forward 200 mm, turn right 90°, drive 200 mm. Download, run from the Brain.","extend the sequence to reach the first cube on the field; measure each leg with a ruler first.","Coding for Cubes: drive the path to the goal zone without touching the robot."),trouble:TRB_CODE,exit:["Write the three blocks you used for the first leg of your path.","Why did you measure before coding?"]},
  {n:4,name:"Using Multiple Programs (Autonomous & Driver)",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"Write your own driver-control program and keep several programs on the Brain in different slots, then plan a run that mixes autonomous and driving.",
   do:"Pairs code a custom Controller program, download it to a second slot, and plan which parts of a run to automate.",
   know:["The Brain has program slots (1–4). You choose the slot when you download. Slot 1 = autonomous, slot 2 = driver is a good classroom rule.","A custom driver program is a forever loop: if a button is pressed, spin a motor; else stop it. Students can change which button does what.","Strategy question for the lesson: which part is reliable enough to automate (a fixed path) and which needs a human (grabbing a moving cube)?"],
   mistakes:["Downloading to slot 1 twice and 'losing' the autonomous program. Name the projects and say the slot out loud.","Forgetting the 'else stop' — the motor keeps spinning after the button is released."],
   sense:"Controller buttons and joysticks are inputs the program reads.",decide:"if button pressed → else.",act:"Spin or stop a motor.",
   real:"Self-driving cars today are exactly this mix: the computer handles the motorway, the human takes over in the car park.",
   stem:"Events and conditions; the idea of a control loop that checks inputs many times a second.",vocab:VOC56,
   quiz:[["Why does the driver program need a 'forever' loop?","Buttons must be checked again and again, not once.",["To keep checking the buttons","To make it faster","Because VEXcode requires it","To save battery"]],["What are program slots for?","Keeping several programs on the Brain and picking one at run time.",["Several programs on the Brain at once","Saving to the cloud","Sharing with other teams","Backing up the firmware"]],["Which part of a run is best to automate?","A fixed, repeatable path.",["A fixed path you can measure","Grabbing a cube that moved","Anything — automate it all","Nothing — driving is always better"]]],
   code:{blocks:CTRL_BLK,py:CTRL_PY,note:"The pattern for any button: if pressed → spin; else → stop. Copy it for the claw with the R buttons."},
   run:RUN_CODE("add the arm control (L up / L down) and test it.","add claw control on the R buttons; download to slot 2; check slot 1 still has the autonomous program.","plan a 60-second run on paper: which 20 seconds are autonomous, which 40 are driven? Try it."),trouble:TRB_CODE.concat(["Button does nothing: the Controller isn't in Devices — add Controller, then the button blocks appear."]),exit:["Draw the if / else for one button.","Which part of your run did you automate and why?"]},
  {n:5,name:"Cube Collector Competition",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"Compete: a timed run combining autonomous and driver control to sort and stack cubes. Score, reflect, improve.",
   do:"Teams run the Cube Collector challenge twice, score with the sheet, debrief.",
   know:["Set up the field before class; tape marks are enough. Print the scoring sheet from the lesson page (or use the hub's rubric).","One 60-second run per heat. Two heats per team; the best counts. The waiting teams referee — that's the engagement trick.","The point of the day is the debrief, not the trophy: what did we change between heat 1 and heat 2?"],
   mistakes:["Teams change the robot between heats without testing — a 30-second test drive before every heat.","The whole class crowding the field. Give waiting teams a strategy sheet to fill in."],
   sense:"Field markings, cube colours, the clock.",decide:"The team's strategy: autonomous first, then drive.",act:"Drive, lift, grab, stack.",
   real:"This is how engineering competitions and real product trials work: fixed rules, limited time, iterate between attempts.",
   stem:"Scoring as data; comparing heat 1 and heat 2; cause and effect of a design change.",vocab:VOC56,
   quiz:[["What should every team do before each heat?","A 30-second test drive — never go in untested.",["A quick test drive","Change the program","Swap the battery","Watch another team"]],["What do waiting teams do?","Referee and fill in a strategy sheet.",["Referee and plan strategy","Wait quietly","Rebuild their robot","Leave the room"]],["What is the most important part of competition day for learning?","The debrief: what changed and why.",["The debrief","The trophy","The fastest run","The field set-up"]]],
   code:{note:"Teams use the programs from Lessons 3 and 4 (slot 1 autonomous, slot 2 driver). No new code — but allow 10 minutes for last tweaks."},
   run:RUN_COMP("Cube Collector"),trouble:TRB_CODE.concat(TRB_BUILD).slice(0,4),exit:["What score did you get in heat 1 and heat 2?","What one change made the biggest difference?"]},
  {n:6,name:"Conclusion",time:"45 min",hw:["brain"],
   blurb:"Reflect on the unit and connect it to a real STEM career — the lesson that turns a game into learning you can assess.",
   do:"Students complete the reflection questions and the Career Connections page in their engineering notebooks.",
   know:["This is where your assessment evidence comes from: notebooks, the reflection answers and the video you took on competition day.","Career Connections on the lesson page names real roles (e.g. automation technician). Let pairs pick one and explain the link.","Mark the hub's rubric for this unit now, while it's fresh."],
   mistakes:["Skipping this lesson because the 'fun' is over — it's the one that produces the written evidence.","Reflection answered in single words. Ask for 'because'."],
   sense:"—",decide:"—",act:"—",
   real:"Engineers write a 'post-mortem' after every project: what worked, what didn't, what next. Same thing.",
   stem:"Communicating results; evaluating a design against criteria.",vocab:VOC56,
   quiz:[["What evidence do you collect in this lesson?","Notebook reflections and the career link — plus the competition video.",["Notebook reflections + competition video","A new robot build","A Python program","Nothing — it's optional"]],["What should a good reflection answer include?","A reason — 'because'.",["A reason (because…)","One word","A score","A drawing only"]],["When do you mark the rubric?","Now, from notebooks and video.",["Now, from notebooks and the video","Before the competition","Next term","Never — VEX marks it"]]],
   code:CONCL,run:RUN_CONCL,trouble:["Students have 'nothing to write': replay the competition video on the board first.","Notebooks lost: the hub's exit tickets from each lesson are a fallback record."],exit:["Which STEM career uses what you did, and how?","If you did the unit again, what would you do differently?"]}
 ]};

U["Castle Crasher"]={url:BASE+"castle-crasher",build:"BaseBot (2nd gen)",band:"7–8",focus:"Sensors",
 summary:"Students code a BaseBot to knock down cube 'castles' — first with no sensors, then adding the Distance Sensor and the Optical Sensor until the robot finds the castles itself.",
 need:"Per pair: 1 Education Kit built as the BaseBot with Distance and Optical Sensors (from Lesson 3), a device with VEXcode IQ. For the class: cubes stacked into castles on a taped field.",
 lessons:[
  {n:1,name:"Introduction",time:"60 min",hw:["brain","motor2"],
   blurb:"Meet the Castle Crasher game and build the BaseBot — the two-motor driving base every VEX IQ unit starts from.",
   do:"Pairs build the BaseBot from the instructions, name the Brain and drive it once.",
   know:["The BaseBot is the simplest VEX IQ robot: Brain, two drive motors, two wheels, a caster. About 30 minutes to build.","Name every Brain (ROBOT-01…) today; by Lesson 3 students need to pair to the right one.","Castle Crasher is fully autonomous — no Controller in this unit. Expect students to ask; tell them the robot will do the driving."],
   mistakes:["Drive motors mounted mirrored so the robot spins. Compare to the last build picture.","Brains left on in the box overnight — flat by Lesson 2."],
   sense:"None yet.",decide:"None yet.",act:"Two drive motors.",
   real:"Every mobile robot — hospital delivery carts, warehouse bots — begins as a driving base exactly like this, then gets sensors.",
   stem:"Differential drive: two wheels turning at different speeds make a turn; the caster carries the weight.",vocab:VOC78,
   quiz:[["What is the BaseBot?","Brain + two drive motors + caster — the base for every unit.",["The basic two-motor driving robot","A robot with a claw","The competition Hero Bot","A sensor testbed"]],["Does Castle Crasher use the Controller?","No — it's fully autonomous.",["No, the robot drives itself","Yes, for all lessons","Only in the competition","Only for the arm"]],["How does a two-wheel robot turn?","One wheel turns faster (or the other way) than the other.",["Wheels turn at different speeds","It has a steering wheel","The caster steers","It can't turn"]]],
   code:NOCODE,run:RUN_BUILD("BaseBot","Castle Crasher"),trouble:TRB_BUILD,exit:["Which two parts make the BaseBot turn?","Why do we name the Brains?"]},
  {n:2,name:"Castle Crasher No Sensors",time:"60 min",hw:["brain","motor2"],
   blurb:"Code the drivetrain: work out the turn angles, set velocity, and plan a path that knocks over the towers — no sensors, just a good plan.",
   do:"Pairs measure the field, calculate turns, write a drive/turn sequence and attempt the Tower Over challenge.",
   know:["Set up Devices → Drivetrain first (ports of the two motors). Then the Drivetrain blocks appear: drive for, turn for, set velocity.","Velocity matters: 100 % skids and overshoots turns. Have students try 30 % vs 80 % and watch the difference.","Angles: students sketch the path and mark each turn in degrees before touching the laptop."],
   mistakes:["Coding by trial and error with no sketch — 20 downloads later, no learning. Sketch first.","Turning at full speed. Turns at 30 %."],
   sense:"Motor encoders count rotations.",decide:"A fixed sequence — the plan.",act:"Drive, turn, drive.",
   real:"Early industrial robots ran 'open-loop' — fixed moves, no feedback. They work only when the world never changes. Watch what happens when a cube is moved.",
   stem:"Angles and bearings; speed vs accuracy; the limit of open-loop control.",vocab:VOC78,
   quiz:[["Why do turns go wrong at 100 % velocity?","The wheels skid, so the turn overshoots.",["Wheels skid and overshoot","The motor overheats","The battery drains","VEXcode blocks it"]],["What should students do before coding the path?","Sketch it and mark every turn in degrees.",["Sketch and mark the angles","Download a template","Drive it with the Controller","Ask the teacher for the answer"]],["What happens if someone moves a castle 10 cm?","The robot misses — there's no sensing.",["The robot misses it","The robot finds it anyway","The program stops","Nothing changes"]]],
   code:{blocks:SQUARE_BLK,py:SQUARE_PY,note:"Stage A: the square. Stage B: replace it with the planned path to the first tower. Slow turns: 'set turn velocity to 30 %'."},
   run:RUN_CODE("drive a 300 mm square (repeat 4: drive, turn 90°).","code the sketched path to the first tower; move the tower 10 cm and watch — discuss.","Tower Over: knock over 3 towers in one run, no touching."),trouble:TRB_CODE,exit:["Why did you lower the turn velocity?","What's the weakness of a robot with no sensors?"]},
  {n:3,name:"Castle Crasher + Distance Sensor",time:"60 min",hw:["brain","motor2","distance"],
   blurb:"Add the Distance Sensor and the 'wait until' block so the robot drives until something is close — then crashes the castle on purpose.",
   do:"Pairs mount the Distance Sensor, add it in Devices, and code drive → wait until distance < 100 mm → act.",
   know:["The Distance Sensor measures how far away the nearest object is, in millimetres. Read it live on the Brain (Devices screen) before coding.","'wait until' is the key block: the robot drives, and the program waits until the sensor condition is true, then continues.","Mount the sensor facing forward, low enough to 'see' a cube. Cables through the frame, not dangling at the wheels."],
   mistakes:["Threshold set to 10 mm — the robot hits the cube before the sensor triggers. Start at 100 mm.","Sensor sees the floor because it's tilted down. Check it's level."],
   sense:"Distance to the nearest object (mm).",decide:"wait until distance < 100.",act:"Stop, then push forward.",
   real:"Car parking sensors and robot vacuums use the same 'drive until something is close' rule.",
   stem:"Thresholds; units (mm); how time-of-flight sensors measure distance with light.",vocab:VOC78,
   quiz:[["What does the Distance Sensor return?","A distance in millimetres to the nearest object.",["Distance in mm","A colour","True/false pressed","Temperature"]],["What does 'wait until' do?","Pauses the program until the condition is true, then continues.",["Waits for a condition to become true","Waits a fixed time","Stops the program","Repeats forever"]],["Robot hits the cube before stopping. Fix?","Raise the threshold (e.g. 100 mm) and lower speed.",["Bigger threshold, slower speed","Smaller threshold","Faster speed","Move the sensor to the back"]]],
   code:{blocks:DIST_BLK,py:DIST_PY,note:"Stage A: drive until < 100 mm and stop. Stage B: after stopping, push forward 150 mm to topple the tower, reverse, turn, repeat."},
   run:RUN_CODE("drive forward, wait until distance < 100 mm, stop. Hold a hand in front to test.","after stopping, push 150 mm to topple the tower, reverse 200 mm, turn 90°.","Cube Crasher: topple 3 towers using the sensor, towers placed by another pair."),trouble:TRB_SENSOR("Distance Sensor").concat(TRB_CODE.slice(0,1)),exit:["What value did you choose for the threshold and why?","Write the 'wait until' line in words."]},
  {n:4,name:"Creating Algorithms",time:"2 × 60 min",hw:["brain","motor2","optical","distance"],
   blurb:"Add the Optical Sensor and combine both sensors into an algorithm: search, find a cube by colour, push it off the field — the Sweep the Field challenge.",
   do:"Pairs mount the Optical Sensor, then write a loop: turn until the Distance Sensor finds something, drive, check colour, push or ignore.",
   know:["The Optical Sensor reads colour (and brightness) of what's directly in front of it, 1–3 cm away. Turn its light on in code.","An algorithm here = a loop with decisions: forever { if distance < X then drive; if colour is red then push; else turn }. Write it in words first.","Two sensors = two devices in Devices, two ports. Label them on the robot with tape."],
   mistakes:["Optical Sensor mounted too high — it reads the wall across the room. Must be cube height, facing forward.","The 'if' placed outside the loop, so the robot checks once and gives up."],
   sense:"Distance (mm) and colour.",decide:"Nested if / else inside forever.",act:"Turn, drive, push.",
   real:"Recycling plants and fruit-packing lines find an item, identify it, then act on it — the same search → identify → act algorithm.",
   stem:"Algorithms as loops with branches; nested conditions; sensor fusion (two inputs, one decision).",vocab:VOC78,
   quiz:[["How close must the Optical Sensor be to read a colour reliably?","About 1–3 cm, square-on, with its light on.",["1–3 cm with the light on","Anywhere up to 1 m","Only touching","It reads from any distance"]],["Why does the if go inside a forever loop?","So the robot keeps checking as the world changes.",["To keep checking continuously","To make it faster","Because of the Python rule","It doesn't matter"]],["What's an algorithm in this lesson?","A loop with decisions: search, identify, act.",["A loop with decisions","A single block","A drawing of the robot","The field layout"]]],
   code:{blocks:OPT_BLK,py:OPT_PY,note:"Stage B pattern: forever → if colour is red → push and light green; else turn 30° and look again. Add the Distance check from Lesson 3 before the colour check for Stage C."},
   run:RUN_CODE("read the Optical Sensor live on the Brain; code 'if red then set Touch LED green'.","the forever loop: if red push forward, else turn 30°. Test with one cube.","Sweep the Field: push every red cube off a taped square; blue cubes stay. Two 60-second attempts.").map(r=>r[0]==="Length"?["Length","Two 60-minute lessons: sensors + Stage A in lesson 1, the algorithm and challenge in lesson 2.",""]:r),trouble:TRB_SENSOR("Optical Sensor"),exit:["Write your algorithm in three lines of plain English.","Which sensor finds the cube and which identifies it?"]},
  {n:5,name:"Castle Crasher Competition",time:"60 min",hw:["brain","motor2","optical","distance"],
   blurb:"Fully autonomous competition: the fastest robot to knock down all the castles wins. Score, debrief, iterate.",
   do:"Teams run two timed, hands-off attempts; the class scores and debriefs.",
   know:["Autonomous only — once Run is pressed nobody touches the robot. Make that the first rule on the board.","Reset the field exactly the same way between runs (tape the castle positions) or the comparison is meaningless.","Keep the debrief questions from the lesson page; they're your rubric evidence for 'evaluate'."],
   mistakes:["Students 'help' the robot. One warning, then the run is void.","Towers rebuilt in slightly different places. Tape marks."],
   sense:"Both sensors.",decide:"The team's algorithm.",act:"Drive and push.",
   real:"Autonomous-vehicle trials run the same course repeatedly and compare times and failures — exactly this.",
   stem:"Fair testing; timing as data; evaluating algorithms by result.",vocab:VOC78,
   quiz:[["What's the first rule of an autonomous competition?","Nobody touches the robot after Run.",["Hands off after Run","Fastest driver wins","Use the Controller if stuck","Only one attempt"]],["Why tape the castle positions?","So every run is a fair comparison.",["Fair, repeatable runs","To stop cheating","It looks tidy","VEX requires it"]],["What goes in the notebook on competition day?","Times, failures and what you'd change.",["Times, failures, changes","The score only","Nothing","A drawing of the trophy"]]],
   code:{note:"Teams run their Lesson 4 program. Allow 10 minutes for a final tweak and a test run before the heats."},
   run:RUN_COMP("Castle Crasher"),trouble:TRB_SENSOR("sensors").slice(0,2).concat(TRB_CODE.slice(0,1)),exit:["Time for heat 1 and heat 2?","Which sensor failed most and why?"]},
  {n:6,name:"Conclusion",time:"45 min",hw:["brain"],
   blurb:"Reflect on the unit and connect it to STEM careers — and collect the written evidence for assessment.",
   do:"Reflection questions and Career Connections in the engineering notebook; rubric marked.",
   know:["Collect: notebooks, the Lesson 4 algorithm in words, a screenshot of the program, competition video.","Career Connections suggests roles like robotics engineer and automation technician — link to the search→identify→act algorithm.","Mark the hub's rubric now."],
   mistakes:["Skipping the lesson.","One-word reflections — require 'because'."],
   sense:"—",decide:"—",act:"—",real:"Engineering teams write up every trial.",stem:"Evaluating and communicating.",vocab:VOC78,
   quiz:[["What's the best evidence of 'implementing an algorithm'?","The program screenshot plus the algorithm in words.",["Program screenshot + algorithm in words","The trophy","A photo of the robot","Attendance"]],["Which career uses search → identify → act?","Automation / robotics engineering, among others.",["Automation engineer","Accountant","Historian","Chef"]],["What makes a reflection assessable?","A reason and a comparison (before/after).",["A reason and a comparison","Length","Neat handwriting","A score"]]],
   code:CONCL,run:RUN_CONCL,trouble:["Students stuck for words: replay the competition video.","Lost notebooks: use the exit tickets."],exit:["Which career connects to this unit and how?","What would you change in your algorithm?"]}
 ]};

U["Treasure Hunt"]={url:BASE+"treasure-hunt",build:"Simple Clawbot (2nd gen)",band:"5–6",focus:"Sensors",
 summary:"Students build the Simple Clawbot, code it to collect and move cubes, then add the Optical Sensor so it finds the red 'treasure' cube on its own.",
 need:"Per pair: 1 Education Kit built as the Simple Clawbot (Optical Sensor added in Lesson 3), a device with VEXcode IQ. For the class: red and other-colour cubes on a taped field.",
 lessons:[
  {n:1,name:"Introduction",time:"60 min",hw:["brain","motor4"],
   blurb:"Meet the Treasure Hunt game and build the Simple Clawbot — a driving base with a claw.",
   do:"Pairs build the Simple Clawbot, name the Brain, and check the claw opens and closes.",
   know:["The Simple Clawbot = BaseBot + arm + claw (four motors). Build time about 45 minutes for new builders.","The claw motor must be able to open and close freely before you code — test by hand that nothing rubs.","Treasure Hunt is autonomous: no Controller in this unit."],
   mistakes:["Claw gears meshed wrong so one jaw moves and the other doesn't. Check both jaws move together.","Arm motor cable too short to reach a port — route cables before the last steps."],
   sense:"None yet.",decide:"None yet.",act:"Drive motors, arm, claw.",
   real:"Pick-and-place robots in factories are a base plus a gripper — the same thing.",stem:"Grippers and gears; levers in the arm.",vocab:VOC56,
   quiz:[["How is the Simple Clawbot different from the BaseBot?","It adds an arm and a claw (two more motors).",["Adds an arm and a claw","It has sensors","It's smaller","It uses the Controller"]],["How should the claw move when correct?","Both jaws together, freely.",["Both jaws together","One jaw only","Only with the motor on","Stiffly"]],["Is Treasure Hunt driven or autonomous?","Autonomous — coded.",["Autonomous","Driver control","Both","Neither — it's unplugged"]]],
   code:NOCODE,run:RUN_BUILD("Simple Clawbot","Treasure Hunt"),trouble:TRB_BUILD.concat(["Claw won't close fully: a gear is one tooth out — remove and re-mesh with both jaws open."]),exit:["Name the four motors' jobs.","What did you test before finishing the build?"]},
  {n:2,name:"Claw No Sensor",time:"60 min",hw:["brain","motor4"],
   blurb:"Code the drivetrain and the claw: drive to a cube, grab it, lift it, carry it to the goal — a planned sequence with no sensor.",
   do:"Pairs set up Drivetrain + two motors in Devices and write a drive-grab-lift-carry sequence for the Clawbot Collector challenge.",
   know:["Devices: Drivetrain (two drive ports) + Motor 'ClawMotor' + Motor 'ArmMotor'. Naming them makes the blocks readable.","Claw and arm use 'spin for … degrees'. Find the right degrees by trial: start at 90 for the claw, 180 for the arm.","Order matters: drive → close claw → lift arm → drive → open claw. Students sketch it as five boxes first."],
   mistakes:["Lifting before the claw is closed — the cube stays behind.","Arm spun too many degrees, straining the motor against the frame. Stop at the first sign of a growl."],
   sense:"Motor encoders.",decide:"A sequence.",act:"Drive, grab, lift, carry, release.",
   real:"Every warehouse 'pick' is this sequence; speed comes later, order comes first.",stem:"Sequencing; degrees of rotation; torque needed to lift.",vocab:VOC56,
   quiz:[["What order grabs a cube?","Drive → close claw → lift arm → drive → open.",["Drive, close, lift, drive, open","Lift, drive, close","Close, drive, lift","Open, lift, drive"]],["How do you find the right claw degrees?","Start at ~90 and adjust by testing.",["Test from about 90°","Always 360°","Use seconds instead","Ask VEX"]],["Why name the motors ClawMotor and ArmMotor?","So the blocks read like the plan.",["Readable blocks","It's required","Faster download","It changes the port"]]],
   code:{blocks:CLAW_BLK,py:CLAW_PY,note:"Stage A: drive and close the claw on a cube. Stage B: lift, turn, carry, release at the goal."},
   run:RUN_CODE("drive 250 mm and close the claw on a cube placed in front.","lift the arm, turn 90°, drive to the goal, open.","Clawbot Collector: move 2 cubes into the goal in one program."),trouble:TRB_CODE.concat(["Arm drops when stopped: add 'set ArmMotor stopping to hold'."]),exit:["Write the five steps of your grab in order.","What degrees did you use for the claw and why?"]},
  {n:3,name:"Claw With Sensor",time:"60 min",hw:["brain","motor4","optical"],
   blurb:"Mount the Optical Sensor at the base of the claw so the robot drives until it sees a red cube, then grabs it — repeat and if/then in action.",
   do:"Pairs add the Optical Sensor, read it live, then code 'repeat until red' → grab → move for the Treasure Mover challenge.",
   know:["The Optical Sensor sits low at the front of the claw so a cube between the jaws is 1–3 cm from it. Turn its light on in code.","'repeat until <colour is red>' with a small drive step inside is the beginner-friendly version of 'drive until it sees red'.","Read the sensor live on the Brain's Devices screen with a red cube and a blue cube before coding — it's the 2-minute demo that makes the lesson click."],
   mistakes:["Sensor mounted facing the floor or too high.","Students expect the sensor to see the cube from across the field. It's a close-range sensor."],
   sense:"Colour of what's between the jaws.",decide:"repeat until red; then act.",act:"Grab, lift, turn.",
   real:"Fruit sorters and recycling pickers use a colour camera the same way: creep forward, identify, grab.",stem:"How a colour sensor works (reflected light); conditions and loops.",vocab:VOC56,
   quiz:[["Where does the Optical Sensor go?","Low at the front, inside the claw's reach.",["Low at the front of the claw","On top of the Brain","Facing backwards","On the arm's tip"]],["What does 'repeat until red' do?","Keeps repeating the inside blocks until the sensor sees red.",["Loops until red is seen","Repeats forever","Runs once","Stops the program"]],["How far can the Optical Sensor read a colour?","About 1–3 cm.",["1–3 cm","1 m","Across the room","Only touching"]]],
   code:{blocks:CLAWOPT_BLK,py:CLAWOPT_PY,note:"Drive in 50 mm steps inside 'repeat until' so the robot stops close enough to grab. Then the Lesson 2 grab sequence."},
   run:RUN_CODE("live-read the sensor on the Brain; code 'if red → Touch LED green'.","repeat until red (drive 50 mm) → close claw → lift → turn 180°.","Treasure Mover: find the one red cube among three and bring it home."),trouble:TRB_SENSOR("Optical Sensor"),exit:["Why does the robot move in small steps?","What would happen if the cube were pink?"]},
  {n:4,name:"Treasure Hunt Competition",time:"60 min",hw:["brain","motor4","optical"],
   blurb:"Compete: find and collect the treasure cubes autonomously; score, debrief, iterate.",
   do:"Teams run two hands-off attempts of the Treasure Hunt challenge; the class scores and debriefs.",
   know:["Autonomous: hands off after Run. Place cubes identically each run (tape).","Lighting changes colour readings — run the competition in the same spot where students tested.","Debrief questions from the lesson page are your 'evaluate' evidence."],
   mistakes:["Running near a window on a sunny afternoon after testing under lights.","No test run before the heat."],
   sense:"Colour.",decide:"The team's loop.",act:"Grab and carry.",real:"Field trials of robots happen under the real conditions, not just the lab.",stem:"Fair testing, variables (light!), scoring as data.",vocab:VOC56,
   quiz:[["Why might the robot fail in the competition but work in testing?","Different light — colour sensors are light-sensitive.",["Different lighting","Battery brand","The program changed","Bad luck"]],["Hands-off rule means?","Nobody touches the robot after Run.",["No touching after Run","Only the teacher touches it","Driver uses one hand","No rule"]],["What should the scorer record besides the score?","What failed, so the debrief has data.",["Failures and why","Nothing","The team's names only","The time of day"]]],
   code:{note:"Teams run their Lesson 3 program. 10 minutes for tweaks and a test run first."},
   run:RUN_COMP("Treasure Hunt"),trouble:TRB_SENSOR("Optical Sensor").slice(0,2),exit:["Score heat 1 / heat 2?","What's one thing you'd change in the loop?"]},
  {n:5,name:"Conclusion",time:"45 min",hw:["brain"],
   blurb:"Reflect, connect to STEM careers, and collect the written evidence.",do:"Reflection questions and Career Connections in notebooks; rubric marked.",
   know:["Evidence: notebooks, Lesson 3 program screenshot, competition video.","Career link: warehouse automation, agricultural robotics.","Mark the rubric now."],mistakes:["Skipping it.","One-word answers."],
   sense:"—",decide:"—",act:"—",real:"Every project ends with a write-up.",stem:"Evaluate and communicate.",vocab:VOC56,
   quiz:[["Best evidence of using a sensor in a program?","Program screenshot + the sentence 'repeat until red…'.",["Screenshot + explanation","The cube","A photo of the sensor","The score"]],["A career that uses 'find by colour then grab'?","Agricultural / warehouse robotics.",["Agricultural robotics","Librarian","Lawyer","Pilot"]],["What makes reflection assessable?","Reason + comparison.",["Reason and comparison","Length","Colour pens","A score"]]],
   code:CONCL,run:RUN_CONCL,trouble:["Replay the video to prompt writing."],exit:["Which career and how?","What would you improve?"]}
 ]};

U["Tug of War"]={url:BASE+"tug-of-war",build:"BaseBot (2nd gen) + attachments",band:"5–6",focus:"Engineering",
 summary:"An engineering unit with almost no coding: students change the BaseBot's gears and mass to pull harder, learning force, mechanical advantage and centre of mass through a tug-of-war.",
 need:"Per pair: 1 Education Kit built as the BaseBot, Controller, string/rope and something to pull (a cup of pens, a small bag). Extra gears and plates from the kit for Lessons 3–4.",
 lessons:[
  {n:1,name:"Introduction",time:"60 min",hw:["brain","motor2","controller"],
   blurb:"Meet the Tug of War competition and build the BaseBot; pair the Controller — this unit is driven, not coded.",
   do:"Pairs build the BaseBot, name the Brain, pair the Controller and drive.",
   know:["This is the easiest unit to teach if you've never coded: students drive with the Controller and change the robot's build.","Driver Control is already on the Brain. Pair the Controller once with the tether cable.","Keep the rear of the BaseBot clear — Lessons 3 and 4 add gears and mass there."],
   mistakes:["Mirrored drive motors.","Controller not charged — it has its own battery."],
   sense:"The driver.",decide:"The driver.",act:"Two drive motors.",real:"Tractors and tow trucks are designed for pulling, not speed — same trade-off this unit explores.",stem:"Force, friction, traction.",vocab:VOC56,
   quiz:[["Does this unit need students to code?","Barely — it's driven; the learning is in the build changes.",["Mostly no — it's about the build","Yes, Python","Yes, every lesson","Only the teacher codes"]],["What program drives the robot?","Driver Control already on the Brain.",["Driver Control on the Brain","A VEXcode project","Python","None"]],["Why keep the back of the BaseBot clear?","Later lessons add gears and mass there.",["For gears and mass later","For the battery","For a sensor","No reason"]]],
   code:NOCODE,run:RUN_BUILD("BaseBot","Tug of War"),trouble:TRB_BUILD,exit:["What two things will we change to pull harder?","Why is a tractor slow?"]},
  {n:2,name:"Pulling Objects with the BaseBot",time:"60 min",hw:["brain","motor2","controller"],
   blurb:"Design a rope attachment and compete in a Robot Tractor Pull: how much can the plain BaseBot drag before the wheels spin?",
   do:"Pairs build a hook or loop for the rope, pull increasing loads, and record the point where the wheels slip.",
   know:["The wheels slipping is the whole lesson: the motors are strong enough, the grip (friction) isn't. Write 'traction' on the board.","Measure the load in a countable unit — number of pens in the cup, number of cubes in the bag.","Record a table: load vs 'pulled / slipped'. That table is the data for Lessons 3–4."],
   mistakes:["Rope tied to the arm bracket high up, tipping the robot. Attach low, near the axle.","Students 'help' by pushing. Hands off during a pull."],
   sense:"Eyes: do the wheels spin?",decide:"Add load or stop.",act:"Drive motors pull.",real:"Why 4WD utes and tractors have heavy, wide tyres: traction limits pulling before engine power does.",stem:"Force, friction, traction; fair testing with one variable.",vocab:VOC56,
   quiz:[["Wheels spin but the robot doesn't move. What's the limit?","Traction (grip), not motor power.",["Traction / friction","Motor power","Battery","The program"]],["Where should the rope attach?","Low, near the axle, so it doesn't tip.",["Low near the axle","High on the arm","On the Brain","Anywhere"]],["What do students record?","A table of load vs pulled/slipped.",["Load vs result table","Nothing","Speed in km/h","Battery %"]]],
   code:NOCODE,run:RUN_CODE("build the rope attachment; pull an empty cup.","add load in steps; record when wheels slip.","Robot Tractor Pull: heaviest load pulled 50 cm wins.").map(r=>r[0]==="5–10"?["5–10","Hand out rope, cups and pens. Show how to tie a loop that won't slip.",""]:r),trouble:["Robot tips forward: attachment too high.","Rope slips off: tie a bowline or use a hook piece.","Drive motors stall and beep: the load is beyond the motors — that's data too; reduce load."],exit:["At what load did your wheels slip?","What limited the robot: motors or grip?"]},
  {n:3,name:"Using a Gear Train",time:"60 min",hw:["brain","motor2","controller"],
   blurb:"Add a gear train to the rear wheels so the motors turn the wheels more slowly but with more force — mechanical advantage — and re-run the tractor pull.",
   do:"Pairs build a gear train (small gear on the motor, big gear on the wheel), test, and repeat the pull.",
   know:["Gear rule in one line: small gear driving a big gear = slower but stronger. Count the teeth and say the ratio out loud (12 → 36 is 3:1).","Build the gear train exactly as the lesson shows; a gear one hole off won't mesh and will click.","Compare to Lesson 2's table: same loads, new results."],
   mistakes:["Gears meshed too tight (binding) or too loose (skipping). Should spin freely by hand.","Students expect it to be faster. It's slower — that's the point."],
   sense:"Eyes and the data table.",decide:"Compare results.",act:"Geared wheels.",real:"First gear in a car or bike: slow, strong. Same physics.",stem:"Gear ratios, torque vs speed, mechanical advantage.",vocab:VOC56,
   quiz:[["Small gear drives a big gear. Result?","Slower, stronger.",["Slower and stronger","Faster and stronger","Faster and weaker","No change"]],["12-tooth driving 36-tooth — ratio?","3:1.",["3:1","1:3","2:1","12:1"]],["Gears click and skip. Cause?","Meshed too loosely / one hole out.",["Meshed too loosely","Battery low","Wrong program","Too much oil"]]],
   code:NOCODE,run:RUN_CODE("build the gear train; spin it by hand — smooth?","re-run the loads from Lesson 2; add to the table.","Gear Train Tractor Pull: heaviest load wins; compare with Lesson 2."),trouble:["Gears bind: move one gear out one hole.","Wheel turns the wrong way: that's normal with one extra gear — swap the motor direction in the Brain's Driver Control settings or add an idler gear.","Still slips: traction is now the limit → Lesson 4."],exit:["Slower or faster after gearing? Stronger or weaker?","What ratio did you build?"]},
  {n:4,name:"Adding Mass",time:"60 min",hw:["brain","motor2","controller"],
   blurb:"Add mass over the geared rear wheels to improve grip and move the centre of mass — then face another robot in a real tug of war.",
   do:"Pairs add IQ plates/parts over the rear wheels, test where the mass works best, then tug against another pair.",
   know:["More weight on the driving wheels = more grip. Where you put it matters: over the drive wheels, low.","Centre of mass: the balance point. Too far back and the front lifts; too far forward and the drive wheels slip.","Now it's robot vs robot: equal rope, a centre line, first to pull the other across wins."],
   mistakes:["Mass piled high → tips.","Mass at the front → drive wheels slip even more."],
   sense:"Eyes.",decide:"Where to put the mass — test.",act:"Pull.",real:"Why tractors carry weights on the wheels and why 4WD tray-backs load the tray before towing.",stem:"Centre of mass, normal force and friction.",vocab:VOC56,
   quiz:[["Where should extra mass go for grip?","Low, over the driving wheels.",["Low over the drive wheels","High at the front","On the arm","Anywhere"]],["Front lifts during the pull. Why?","Centre of mass too far back.",["Mass too far back","Mass too far forward","Gears too fast","Battery low"]],["What is centre of mass?","The balance point of the robot.",["The balance point","The heaviest part","The motor","The Brain"]]],
   code:NOCODE,run:RUN_CODE("add mass over the rear wheels; test pull.","move the mass forward/back; record which position pulls the most.","Tug of War: pair vs pair, best of three.").map(r=>r[0]==="Length"?["Length","One 60-minute lesson; the tug itself needs a referee per rope.",""]:r),trouble:["Robot tips: lower the mass.","Rope breaks: use the kit's string doubled or a shoelace.","Arguments: a taped centre line and a 10-second rule."],exit:["Where did the mass work best and why?","Which mattered more in your tug: gears or mass?"]},
  {n:5,name:"Tug of War Competition",time:"60 min",hw:["brain","motor2","controller"],
   blurb:"The class tournament: bracket, referee, best of three — then the debrief that turns it into physics.",
   do:"Teams compete in a bracket; waiting teams referee and record which designs win.",
   know:["Set the rope length and centre line before class. Best of three per match.","Give the audience a job: a sheet to predict the winner and why (gears? mass?). That's the science.","Debrief: what did every winning robot have in common?"],
   mistakes:["Matches with no referee. One referee per rope.","No time for the debrief — stop the bracket at 40 minutes whatever happens."],
   sense:"—",decide:"Strategy: when to pull hard.",act:"Pull.",real:"Engineering 'bake-offs' compare designs under identical rules.",stem:"Evaluating designs with evidence; the engineering design process.",vocab:VOC56,
   quiz:[["What do spectators do?","Predict and explain — gears or mass?",["Predict winners and say why","Cheer only","Rebuild","Nothing"]],["When must the debrief start?","At 40 minutes, even mid-bracket.",["Around 40 minutes","When the bracket finishes","Next lesson","Never"]],["What question ends the unit?","What did the winning robots have in common?",["What winners had in common","Who was loudest","Who built fastest","Which colour won"]]],
   code:NOCODE,run:RUN_COMP("Tug of War (best of three)"),trouble:["Ties: measure which robot crossed first with a phone video.","Robot stalls and beeps: motors protecting themselves — 10 s rest."],exit:["What did the winning designs share?","What would you change for a rematch?"]},
  {n:6,name:"Conclusion",time:"45 min",hw:["brain"],
   blurb:"Reflect, connect to careers (mechanical engineering, agriculture) and collect the data tables as evidence.",do:"Reflection + Career Connections in notebooks; data tables checked; rubric marked.",
   know:["Evidence here is the data tables from Lessons 2–4 plus the reflection.","Careers: mechanical engineer, agricultural machinery, automotive.","Mark the rubric now."],mistakes:["Skipping it.","Tables without units."],
   sense:"—",decide:"—",act:"—",real:"Engineers report tests with tables, not stories.",stem:"Data, evaluation.",vocab:VOC56,
   quiz:[["Best evidence of a fair test in this unit?","A table changing one thing at a time.",["A one-variable table","A photo","The trophy","A Python file"]],["A career using gears and traction?","Mechanical engineering.",["Mechanical engineer","Dentist","Translator","Chef"]],["Reflection needs…?","A reason and a comparison.",["Reason + comparison","One word","A score","A drawing"]]],
   code:CONCL,run:RUN_CONCL,trouble:["Prompt with the three tables side by side."],exit:["Which career and how?","Gears or mass — which taught you more?"]}
 ]};

U["Team Freeze Tag"]={url:BASE+"team-freeze-tag",build:"BaseBot (2nd gen) + Bumper Switch + Touch LED",band:"5–6",focus:"Engineering",
 summary:"Students learn to drive the BaseBot well, test different wheels, then add a Bumper Switch and Touch LED so a 'tag' freezes the robot — ending in a team game.",
 need:"Per pair: 1 Education Kit built as the BaseBot, Controller, the kit's alternative wheels, Bumper Switch and Touch LED. A taped arena for the class.",
 lessons:[
  {n:1,name:"Introduction",time:"60 min",hw:["brain","motor2","controller"],
   blurb:"Meet Team Freeze Tag, set up battery and Controller, build the BaseBot.",do:"Pairs charge-check, pair the Controller and build the BaseBot.",
   know:["Mostly driving until Lesson 4, when a small program makes the tag work.","Controller pairing: tether cable once. Controller has its own battery — charge it.","Name the Brains; tape the number on."],mistakes:["Mirrored motors.","Flat Controllers."],
   sense:"The driver.",decide:"The driver.",act:"Two drive motors.",real:"Remote-controlled bomb-disposal robots are driven, not autonomous — skilled driving is a real job.",stem:"Differential drive and steering.",vocab:VOC56,
   quiz:[["What's added to the BaseBot later in this unit?","Bumper Switch and Touch LED (Lesson 4).",["Bumper Switch + Touch LED","A claw","A Distance Sensor","A second Brain"]],["How does the Controller pair?","Tether cable once.",["Tether cable once","Bluetooth menu","It's always paired","USB to laptop"]],["Why name Brains?","Right pairing, right robot.",["Correct pairing","Rules","Speed","Battery"]]],
   code:NOCODE,run:RUN_BUILD("BaseBot","Team Freeze Tag"),trouble:TRB_BUILD,exit:["What does a Bumper Switch detect?","Why charge the Controller too?"]},
  {n:2,name:"Driving with the IQ Controller",time:"60 min",hw:["brain","motor2","controller"],
   blurb:"Learn to drive well: a figure-eight course, then faster, then backwards. Skill before speed.",do:"Pairs drive a taped figure-eight; time and refine; swap roles.",
   know:["Driver Control on the Brain. Explore the Brain's Driver Control settings: students can choose tank or arcade control.","Figure-eight is the drill because it forces smooth turns both ways.","Time each attempt; three attempts each student; improvement is the data."],mistakes:["Full-stick driving. Teach 'half stick, then more'.","One student drives all lesson."],
   sense:"Driver.",decide:"Driver.",act:"Motors.",real:"Drone pilots and surgeons train on exactly this kind of precision drill.",stem:"Reaction time, practice curves, measuring improvement.",vocab:VOC56,
   quiz:[["Why a figure-eight?","Smooth turns both directions.",["Turns both ways","It's fun","Rules say so","Tests battery"]],["Tank vs arcade control?","Two joysticks (one per side) vs one joystick for both.",["Two sticks vs one stick","Fast vs slow","Forward vs reverse","Blocks vs Python"]],["What's the data in this lesson?","Lap times improving across attempts.",["Lap times","Battery %","Number of crashes","Nothing"]]],
   code:NOCODE,run:RUN_CODE("each student drives the figure-eight once, slowly.","three timed attempts each; record.","fastest clean lap (no cone touches) wins; backwards for a bonus."),trouble:["Robot veers: swap motor cables or check wheel rubbing.","Controller drifts: calibrate in Brain settings.","Range problems: keep within 5 m, line of sight."],exit:["Your three lap times?","Tank or arcade — which suits you and why?"]},
  {n:3,name:"Changing the Wheels",time:"60 min",hw:["brain","motor2","controller"],
   blurb:"Swap the BaseBot's wheels for the other types in the kit and test which grip, slide or turn best for tagging.",do:"Pairs test two or three wheel combinations on the same course and record.",
   know:["The kit has more than one wheel type (sizes and tread). Bigger = faster but less torque; grippier = better turns, slower slides.","Fair test: same course, same driver, change only the wheels.","Omni/slick wheels at the back let the robot spin faster — great for dodging."],mistakes:["Changing wheels and driver at once.","Wheels not pushed fully onto the shaft — wobble."],
   sense:"Driver + stopwatch.",decide:"Which wheels?",act:"Drive.",real:"F1 teams choose tyres per track for the same reasons.",stem:"Friction, circumference vs speed, fair testing.",vocab:VOC56,
   quiz:[["Bigger wheels → ?","Faster, less torque.",["Faster but weaker","Slower but stronger","No change","More grip"]],["What stays the same in a fair wheel test?","Course and driver.",["Course and driver","Nothing","The wheels","The battery only"]],["Wobbling wheel cause?","Not fully on the shaft.",["Not seated on the shaft","Wrong program","Low battery","Wrong size"]]],
   code:NOCODE,run:RUN_CODE("fit wheel set A; one lap.","fit set B (and C); same driver, same lap; record.","choose your tagging set-up and justify it in the notebook."),trouble:["Shaft too short for a big wheel: use the longer shaft from the kit.","Robot now drags: a wheel is on backwards (tread direction)."],exit:["Which wheels did you choose and why?","What did you keep the same?"]},
  {n:4,name:"Adding the Bumper Switch and Touch LED",time:"60 min",hw:["brain","motor2","controller","bumper","touchled"],
   blurb:"Add a Bumper Switch at the back and a Touch LED on top, then write the small program that freezes the robot (LED red, motors stop) when tagged.",do:"Pairs mount both parts, add them in Devices, and code: if bumper pressed → LED red, stop for 3 s; else LED green. Then 1-on-1 freeze tag.",
   know:["The Bumper Switch is a button — pressed or not. The Touch LED is both a button and a light; today it's the light.","The program is a forever loop with one if/else. Students who finished Lesson 2 driving can also keep driving with the Controller while this runs — assign the drivetrain to the joysticks in Devices.","Mount the Bumper Switch on a plate at the back where a tag will hit it."],mistakes:["Bumper mounted where nothing can press it.","if/else outside the forever loop."],
   sense:"Bumper pressed?",decide:"if/else.",act:"LED colour, motors stop.",real:"Collision sensors on robot vacuums and lift doors do exactly this: a bump triggers a stop.",stem:"Digital input (on/off), conditions, feedback to the user via light.",vocab:VOC56,
   quiz:[["What does the Bumper Switch report?","Pressed or not pressed.",["Pressed / not pressed","Distance","Colour","Speed"]],["Why forever around the if?","To keep checking for a tag.",["Keep checking","Make it faster","Required by Python","No reason"]],["Touch LED is…?","Both a button and a light.",["Button and light","Only a light","Only a button","A sensor for colour"]]],
   code:{blocks:BUMP_BLK,py:BUMP_PY,note:"Add the Controller to Devices and tick the drivetrain's joystick assignment so students can drive while this program runs. Stage C: count tags in a variable and show it on the Brain screen."},
   run:RUN_CODE("mount parts; code 'if bumper pressed → LED red else green'; test by hand.","add 'stop driving' and 'wait 3 s' in the if; assign the drivetrain to the joysticks; drive and get tagged.","1-on-1 Freeze Tag in a taped square: most tags in 60 s."),trouble:TRB_SENSOR("Bumper Switch").concat(["Can't drive while the program runs: the Controller isn't configured — Devices → Controller → drivetrain assignment."]),exit:["Write the if/else in words.","What does the Touch LED tell the players?"]},
  {n:5,name:"Team Freeze Tag Competition",time:"60 min",hw:["brain","motor2","controller","bumper","touchled"],
   blurb:"Teams of two or three robots play full Team Freeze Tag: tagged robots freeze until a teammate 'unfreezes' them.",do:"Teams play round-robin games; referees count tags and freezes.",
   know:["Agree the unfreeze rule before you start (teammate bumps the frozen robot's bumper, or touches the Touch LED).","Arena size: about 2 × 2 m per 4 robots; bigger is boring, smaller is chaos.","Referees per arena: one for tags, one for time."],mistakes:["No unfreeze rule → arguments.","Too many robots per arena."],
   sense:"Bumper.",decide:"Program + driver strategy.",act:"Drive, freeze, unfreeze.",real:"Multi-robot coordination (warehouse fleets) is a real research area — this is its playground version.",stem:"Strategy, teamwork, rules as constraints.",vocab:VOC56,
   quiz:[["What must be agreed before play?","The unfreeze rule.",["Unfreeze rule","Robot colours","Who goes first","Battery levels"]],["Arena per 4 robots?","About 2 × 2 m.",["About 2 × 2 m","The whole room","0.5 × 0.5 m","A corridor"]],["How many referees per arena?","Two: tags and time.",["Two","None","Five","One per robot"]]],
   code:{note:"Teams run their Lesson 4 program. 5 minutes to add the unfreeze (Touch LED pressed → LED green, resume)."},
   run:RUN_COMP("Team Freeze Tag (2-minute games)"),trouble:["Tags not counting: bumper too recessed — add a plate.","Robots freeze permanently: wait block too long or no unfreeze branch."],exit:["Your team's strategy?","What rule would you change?"]},
  {n:6,name:"Conclusion",time:"45 min",hw:["brain"],
   blurb:"Reflect, connect to careers and collect evidence (wheel tests, the program, game video).",do:"Reflection + Career Connections; rubric marked.",
   know:["Evidence: Lesson 3 table, Lesson 4 program screenshot, game video.","Careers: robotics technician, game designer, automotive engineer.","Mark the rubric now."],mistakes:["Skipping it.","No 'because'."],
   sense:"—",decide:"—",act:"—",real:"Write-ups end every engineering project.",stem:"Evaluate, communicate.",vocab:VOC56,
   quiz:[["Best evidence of a digital input in a program?","Screenshot of if bumper pressed → …",["The if-bumper screenshot","The arena photo","The score","The wheels"]],["A career linked to this unit?","Robotics technician / game design.",["Robotics technician","Florist","Pilot","Judge"]],["Reflection must include?","Reason + comparison.",["Reason and comparison","A joke","A score","Nothing"]]],
   code:CONCL,run:RUN_CONCL,trouble:["Replay a game video to prompt."],exit:["Career and how?","What did wheels teach you about design?"]}
 ]};

U["Up and Over"]={url:BASE+"up-and-over",build:"Clawbot (2nd gen)",band:"7–8",focus:"Engineering",
 summary:"Engineering design with a driven Clawbot: students redesign the claw and the arm, configure motor groups, and move cubes over a wall in the Up and Over game.",
 need:"Per pair: 1 Education Kit built as the Clawbot, Controller, a device with VEXcode IQ; a 'wall' (a row of boxes or a plank) and cubes.",
 lessons:[
  {n:1,name:"Introduction",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"Meet Up and Over, set up battery and Controller, start the engineering notebook, build the Clawbot.",do:"Pairs build the Clawbot, pair the Controller, set up their engineering notebook.",
   know:["The engineering notebook starts here: date, sketch, what we tried, what happened. It's the main assessment artefact for this unit.","Clawbot build ~45 min; keep it built all unit.","Driven with the Controller using Driver Control; Lesson 4 adds a VEXcode step."],mistakes:["No notebook habit from day one.","Claw gears mis-meshed."],
   sense:"Driver.",decide:"Driver.",act:"Drive, arm, claw.",real:"Every engineering team keeps a design log — it's how patents and safety cases are proven.",stem:"The engineering design process: define, ideate, prototype, test, iterate.",vocab:VOC78,
   quiz:[["What's the main assessment artefact of this unit?","The engineering notebook.",["Engineering notebook","The trophy","A Python file","A photo"]],["How is the Clawbot driven?","Controller + Driver Control.",["Controller / Driver Control","Autonomous only","Voice","Laptop keys"]],["What goes in a notebook entry?","Date, sketch, what we tried, what happened.",["Date, sketch, tried, happened","Just the score","Names only","A title"]]],
   code:NOCODE,run:RUN_BUILD("Clawbot","Up and Over"),trouble:TRB_BUILD,exit:["Write your first notebook entry (3 lines).","What will you improve first — claw or arm?"]},
  {n:2,name:"Claw Design",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"What makes a claw effective? Scout other teams' ideas, redesign the claw, test it in the Grab and Go challenge.",do:"Pairs study claws (grip surface, jaw shape, opening width), modify theirs, test grabbing cubes against the clock.",
   know:["Claw criteria to write on the board: grips a cube, doesn't drop it when lifting, opens wide enough, doesn't jam.","'Scouting' = looking at other teams' robots and noting ideas in the notebook — it's encouraged, not cheating.","One change, test, record. Then the next change."],mistakes:["Three changes at once.","Rubber bands everywhere, then the motor can't open the claw."],
   sense:"—",decide:"Design choice from criteria.",act:"Claw grabs.",real:"Robot grippers in fruit picking and recycling are designed to exactly these criteria.",stem:"Friction, levers, criteria-based design.",vocab:VOC78,
   quiz:[["What is scouting here?","Learning from other teams' designs and noting it.",["Noting other teams' ideas","Spying on the answer key","Copying programs","Cheating"]],["How many changes between tests?","One.",["One","Three","As many as possible","None"]],["Where do criteria come from?","The game: grip, lift, open width, no jam.",["What the game needs","The teacher's favourite","VEX's rulebook","Random"]]],
   code:NOCODE,run:RUN_CODE("baseline: time to grab and lift one cube; record.","modify the claw (one change); re-test; record.","Grab and Go: most cubes moved past a line in 60 s."),trouble:["Claw jams: a pin interfering with the gear.","Cube slips: add grip surface (rubber feet pieces) inside the jaws."],exit:["Your one claw change and its effect?","Which criterion mattered most?"]},
  {n:3,name:"Arm Designs",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"What makes an arm effective? Lift height, reach and strength — redesign the arm and stack as many cubes as possible in one minute (Stacked Up).",do:"Pairs modify arm length/gearing, test lift height and stacking, record.",
   know:["Longer arm = more reach and height, less strength and more wobble. There's no free lunch — that's the lesson.","Gearing the arm motor (small gear → big gear) trades speed for lifting strength.","Check the arm can't crash into the Brain or cables at full travel."],mistakes:["Arm so long the robot tips.","Arm motor straining — stop and gear it."],
   sense:"—",decide:"Trade-offs.",act:"Lift.",real:"Cranes and excavators are all about reach vs load — the same curve.",stem:"Levers, torque, moments, centre of mass.",vocab:VOC78,
   quiz:[["Longer arm gives…?","More reach, less strength, more wobble.",["More reach, less strength","More strength","Less reach","No change"]],["To lift heavier, gear the arm motor…?","Small gear driving a big gear.",["Small → big gear","Big → small gear","Remove gears","Use two batteries"]],["Robot tips when lifting. Why?","Centre of mass moved past the wheels.",["Centre of mass too far forward","Battery flat","Claw too small","Wrong program"]]],
   code:NOCODE,run:RUN_CODE("baseline: stack 2 cubes; time it.","one arm change; re-test; record.","Stacked Up: tallest stack in 60 s."),trouble:["Arm drops under load: gear it or add a rubber-band assist.","Arm hits cables: re-route."],exit:["Your arm change and its trade-off?","How high can you stack now?"]},
  {n:4,name:"Motor Groups",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"Two motors on one arm? In VEXcode IQ a 'motor group' makes two motors act as one. Configure it, choose your driver, iterate for the Up and Over challenge.",do:"Pairs add a second arm motor (optional), configure a Motor Group in Devices, assign Controller buttons, and test moving cubes over the wall.",
   know:["Motor Group = two motors treated as one device in Devices; one must be set 'reversed' so they don't fight.","This is the lesson's VEXcode step: Devices → + → Motor Group → ports → reverse one → assign to Controller buttons. No blocks needed if you use the Controller assignment.","Choosing a driver: let the data decide — timed runs for each student."],mistakes:["Both motors same direction → arm doesn't move and motors growl.","Buttons assigned to the wrong group."],
   sense:"Controller.",decide:"Driver + configuration.",act:"Grouped motors lift together.",real:"Big machines often use two motors in sync — lifts, garage doors, aircraft flaps.",stem:"Synchronised actuators; doubling torque.",vocab:VOC78,
   quiz:[["What's a motor group?","Two motors configured to act as one.",["Two motors as one device","A motor brand","A gear set","A Controller mode"]],["Why reverse one motor in the group?","They face opposite ways; otherwise they fight.",["So they don't fight each other","To save battery","Rules","It's optional decoration"]],["How to choose the driver fairly?","Timed runs for each student.",["Timed runs","Loudest wins","Teacher picks","Alphabetical"]]],
   code:{blocks:CTRL_BLK,py:CTRL_PY,note:"If you prefer blocks over the Controller assignment, this is the pattern — with 'ArmGroup' in place of ArmMotor. Download to slot 2; Driver Control stays in slot 1."},
   run:RUN_CODE("configure the Motor Group; test up/down with the buttons.","iterate: claw + arm + driver; three timed wall-crossings.","Up and Over practice: most cubes over the wall in 60 s."),trouble:["Arm stalls: one motor not reversed.","Buttons do nothing: Controller not added in Devices."],exit:["Why does a motor group need one motor reversed?","Who drives and what data chose them?"]},
  {n:5,name:"Up and Over Competition",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"Compete: move cubes over the wall in 60 seconds; two heats; debrief on design decisions.",do:"Teams compete; referees score; debrief by design decision.",
   know:["Set the wall height before class and don't change it.","Scorer records cubes over, cubes dropped, and time of first score.","Debrief question: which design decision (claw, arm, driver) earned the most points?"],mistakes:["Changing the wall mid-competition.","No test run."],
   sense:"—",decide:"Strategy.",act:"Drive, grab, lift, place.",real:"Design reviews ask exactly: which decision paid off?",stem:"Evaluating design decisions with scores.",vocab:VOC78,
   quiz:[["What must stay fixed?","The wall height.",["Wall height","Driver","Robot","Nothing"]],["What does the scorer record?","Cubes over, dropped, time to first score.",["Over, dropped, time to first","Score only","Names","Battery %"]],["Debrief question?","Which design decision earned most points?",["Which decision paid off","Who was fastest","Who was loudest","Which colour cube"]]],
   code:{note:"Teams use their Lesson 4 configuration/program. 10 minutes for tweaks and a test run."},
   run:RUN_COMP("Up and Over"),trouble:["Cubes drop over the wall: claw grip — Lesson 2 fix.","Arm too slow: gearing trade-off — accept or change."],exit:["Scores heat 1/2?","Which design decision mattered most?"]},
  {n:6,name:"Conclusion",time:"45 min",hw:["brain"],
   blurb:"Reflect, connect to careers (mechanical/mechatronic engineering), and hand in the engineering notebook.",do:"Reflection + Career Connections; notebooks collected; rubric marked.",
   know:["The notebook is the evidence — it should show at least three test-change-test cycles.","Careers: mechanical engineer, mechatronics, industrial design.","Mark the rubric now."],mistakes:["Notebook written up after the fact from memory.","Skipping the lesson."],
   sense:"—",decide:"—",act:"—",real:"Design logs are legal documents in engineering.",stem:"Evaluate, communicate.",vocab:VOC78,
   quiz:[["What should the notebook show?","At least three test → change → test cycles.",["Test-change-test cycles","The score","A title page","Photos only"]],["A career using claw/arm design?","Mechatronics / mechanical engineering.",["Mechatronics engineer","Barista","Author","Pilot"]],["Reflection must include?","Reason + comparison.",["Reason and comparison","A score","Length","Nothing"]]],
   code:CONCL,run:RUN_CONCL,trouble:["Thin notebooks: give 15 minutes to reconstruct from photos — and say this is why we write as we go."],exit:["Career and how?","Your best design decision?"]}
 ]};

U["Robot Soccer"]={url:BASE+"robot-soccer",build:"Simple Clawbot (2nd gen) + intake",band:"7–8",focus:"Competition",
 summary:"A short unit: build the Simple Clawbot, design an intake (a 'manipulator') to grab, pass and score balls, then play robot soccer.",
 need:"Per pair: 1 Education Kit built as the Simple Clawbot, Controller, a device with VEXcode IQ; a taped pitch, two goals, a ball from the kit or a soft ball.",
 lessons:[
  {n:1,name:"Introduction",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"Build the Simple Clawbot, charge Controller and battery, get ready to code.",do:"Pairs build, pair the Controller, drive.",
   know:["Short unit (4 lessons) — good first VEX IQ unit for Years 7–8 if time is tight.","Driven with the Controller; Lesson 2 configures motor groups/joysticks in VEXcode.","Pitch and goals: tape and two boxes on their sides."],mistakes:["Mirrored motors.","Rushing the claw."],
   sense:"Driver.",decide:"Driver.",act:"Drive, claw.",real:"RoboCup is a real international robot-soccer competition aiming at humanoid robots by 2050.",stem:"Design process; teamwork.",vocab:VOC78,
   quiz:[["How long is this unit?","Four lessons.",["4 lessons","10 lessons","1 lesson","A term"]],["What's a manipulator?","The part that handles the ball — a claw or intake.",["The part that handles the ball","The Controller","The driver","The Brain"]],["Is Robot Soccer driven?","Yes, with the Controller.",["Driven with the Controller","Autonomous","Both halves","Unplugged"]]],
   code:NOCODE,run:RUN_BUILD("Simple Clawbot","Robot Soccer"),trouble:TRB_BUILD,exit:["What's a manipulator?","What will you change for soccer?"]},
  {n:2,name:"Manipulators",time:"2 × 60 min",hw:["brain","motor4","controller"],
   blurb:"Passive vs active manipulators: design an intake that grabs, passes and scores, configure motor groups and joysticks, iterate in one-on-one games.",do:"Pairs design an intake (passive scoop or active roller/claw), configure Devices, play one-on-one and iterate.",
   know:["Passive manipulator = no motor (a scoop or wedge). Active = motorised (claw, roller). Both are legal; passive is faster to build, active scores more reliably.","VEXcode step: Devices → Controller → assign drivetrain to joysticks; Motor Group for a two-motor intake if used.","One-on-one games are the test: 2 minutes, iterate, play again."],mistakes:["Intake so big it blocks the robot's own turning.","No time left for iteration — cap build at 25 minutes."],
   sense:"Driver.",decide:"Design + strategy.",act:"Intake grabs, passes, scores.",real:"Grippers vs suction vs scoops: every warehouse robot team makes the same passive/active choice.",stem:"Mechanisms, trade-offs, iteration.",vocab:VOC78,
   quiz:[["Passive manipulator means?","No motor — a scoop or wedge.",["No motor","Two motors","Sensor-controlled","Autonomous"]],["Where do you assign joysticks?","Devices → Controller in VEXcode IQ.",["Devices → Controller","Brain settings","On the Controller","You can't"]],["What's the test for an intake?","One-on-one games, then iterate.",["Play, then iterate","A ruler","Teacher approval","Weight"]]],
   code:{blocks:CTRL_BLK,py:CTRL_PY,note:"For an active intake, the button pattern (spin / spin reverse / stop) with 'IntakeMotor'. Passive intakes need no code beyond the joystick assignment."},
   run:RUN_CODE("sketch and build the intake (25 min cap).","configure Controller; one-on-one 2-minute game; one change.","One-on-One Robot Soccer: best of three.").map(r=>r[0]==="Length"?["Length","Two 60-minute lessons: build + first games, then iterate + games.",""]:r),trouble:["Ball escapes: narrow the intake or add side guides.","Robot can't turn: intake too wide — within the robot's width."],exit:["Passive or active — why?","Your one change and its effect?"]},
  {n:3,name:"Robot Soccer Competition",time:"60 min",hw:["brain","motor4","controller"],
   blurb:"Tournament: 2v2 or 1v1 matches, referees, scores, debrief.",do:"Teams play a bracket; referees and scorers rotate.",
   know:["2-minute halves; swap ends. One referee per pitch.","Rules on the board before kick-off: no ramming, ball must be released to score if you choose that rule.","Debrief: which intake design scored most?"],mistakes:["Ramming → broken claws. Enforce.","No debrief."],
   sense:"—",decide:"Strategy.",act:"Drive, intake, shoot.",real:"RoboCup rules evolve every year for the same reasons your class rules will.",stem:"Evaluating designs under rules.",vocab:VOC78,
   quiz:[["What's on the board before kick-off?","The rules (no ramming etc.).",["The rules","The bracket only","Battery levels","Nothing"]],["Why swap ends?","Fairness (light, floor, goal size).",["Fairness","Tradition","Battery","Noise"]],["Debrief question?","Which intake design scored most and why?",["Which intake scored most","Who shouted most","Who built fastest","Which ball"]]],
   code:{note:"Teams use their Lesson 2 configuration. 5 minutes to check pairing and buttons."},
   run:RUN_COMP("Robot Soccer (2-minute halves)"),trouble:["Controllers interfering: each pairs to its own Brain; keep robots > 1 m apart when pairing.","Claws broken by ramming: enforce the rule; spare parts from the donor kit."],exit:["Goals for/against?","Which intake design won and why?"]},
  {n:4,name:"Conclusion",time:"45 min",hw:["brain"],
   blurb:"Reflect, connect to careers and collect the evidence (intake sketches, game video).",do:"Reflection + Career Connections; rubric marked.",
   know:["Evidence: intake sketches with iterations, game video, reflection.","Careers: mechanical design, sports technology, robotics research (RoboCup).","Mark the rubric now."],mistakes:["Skipping.","No 'because'."],
   sense:"—",decide:"—",act:"—",real:"Teams write season reviews.",stem:"Evaluate, communicate.",vocab:VOC78,
   quiz:[["Best evidence of iteration?","Sketches showing versions 1, 2, 3.",["Versioned sketches","The trophy","The ball","Attendance"]],["A career linked to robot soccer?","Robotics research / mechanical design.",["Robotics research","Dentist","Translator","Chef"]],["Reflection needs?","Reason + comparison.",["Reason and comparison","Length","A score","Colour"]]],
   code:CONCL,run:RUN_CONCL,trouble:["Replay match video to prompt."],exit:["Career and how?","Version 1 vs version 3 of your intake — what changed?"]}
 ]};

U["Competition 101 · VIQRC Level Up"]={url:BASE+"competition-101-vex-iq-level-up",build:"Hero Bot 'Flop' (2026–27)",band:"7–8",focus:"Competition",
 summary:"Seven flexible sessions that take a brand-new team from first meeting to first VEX IQ Robotics Competition (2026–27 game: Level Up — scoring Bean Bags into goals). Best run as a club or elective, not a timetabled unit.",
 need:"Per team (2–4 students): a Competition Kit or an Education Kit plus the Level Up game elements, Controller, a device with VEXcode IQ, an engineering notebook. Team registration gives a team number and a Virtual Skills key.",
 lessons:[
  {n:1,name:"Session 1 · Getting started with your team",time:"60–90 min",hw:["controller"],
   blurb:"Watch the Level Up game reveal, play the virtual version with the Controller plugged into a computer, then set team rules and season goals.",do:"Students play Virtual Level Up (Controller + USB-C to a computer), then write team rules and goals in the notebook.",
   know:["No robot needed today — the game is played virtually first. You need the Controller, a USB-C cable and the team's Virtual Skills key (from registration).","Level Up scoring in one line: get Bean Bags into goals; the tallest goal (L4) is worth most. Read the game manual's first two pages; that's enough for today.","Team rules written by students stick better than yours. Prompt: how do we decide, how do we share driving, what happens when we disagree?"],mistakes:["Skipping the rules/goals activity for 'more playing'.","No registration yet, so no Virtual Skills key — register before the session."],
   sense:"—",decide:"Team agreements.",act:"Virtual driving.",real:"Pro teams in any sport start a season with a game review and team agreements.",stem:"Reading rules as constraints; goal setting; strategy.",vocab:VOC78,
   quiz:[["What's needed to play Virtual Level Up?","Controller, USB-C cable, a computer, the Virtual Skills key.",["Controller + USB-C + computer + key","A built robot","The field","Nothing"]],["How does a team score in Level Up?","Bean Bags into goals; higher goals score more.",["Bean Bags into goals","Pushing cubes off","Driving fastest","Tagging robots"]],["Who writes the team rules?","The students.",["The students","The teacher","VEX","The parents"]]],
   code:NOCODE,run:[["0–10","Game reveal video from the session page.","\"What's the hardest-looking way to score?\""],["10–35","Play Virtual Level Up in pairs; swap every 5 minutes.",""],["35–55","Team rules and season goals in the notebook (session template).",""],["55–60","Share one goal per team.",""],["Length","60–90 minutes; sessions are flexible and can span meetings.",""]],trouble:["Controller not detected: use the USB-C data cable, not a charge-only one; try another port.","No key: register the team first (teacher/coach account)."],exit:["One scoring method in Level Up?","Your team's first rule?"]},
  {n:2,name:"Session 2 · Building your first robot (Flop)",time:"2–3 sessions",hw:["brain","motor4","controller"],
   blurb:"Build this year's Hero Bot, Flop, from the official instructions; drive virtual Flop and try coding it in VEXcode VR while you wait for parts.",do:"Teams build Flop over 2–3 meetings; while building, pairs drive and code virtual Flop.",
   know:["Flop is the 2026–27 Hero Bot — VEX's own reference design for Level Up. Building it is the fastest route to a competitive robot.","It's a long build (several hours). Split the instructions into chunks and assign them; keep a parts tray per chunk.","Virtual Flop in VEXcode VR lets half the team drive/code while the other half builds."],mistakes:["Whole team crowding one build — split into sub-assemblies.","Not checking the step counter — a missed step at 40 costs an hour at 120."],
   sense:"—",decide:"—",act:"Flop's drive, lift and intake.",real:"Reference designs are how engineers learn: build the known-good thing, then improve it.",stem:"Mechanisms, following complex instructions, division of labour.",vocab:VOC78,
   quiz:[["What is Flop?","The 2026–27 Hero Bot for Level Up.",["This season's Hero Bot","A game piece","A sensor","A program"]],["How to run a long build with four students?","Split into sub-assemblies and parts trays.",["Sub-assemblies in parallel","One builds, three watch","Everyone on the same step","Skip steps"]],["What do non-builders do?","Drive and code virtual Flop in VEXcode VR.",["Virtual Flop in VEXcode VR","Homework","Nothing","Play Virtual Skills for the key"]]],
   code:{note:"Virtual coding in VEXcode VR uses the same blocks as the real robot. Real-robot code starts in Session 3."},
   run:[["Meeting 1","Unbox and sort; sub-assembly A and B in parallel; virtual driving for the rest.",""],["Meeting 2","Sub-assemblies C and D; first cable routing; virtual coding.",""],["Meeting 3","Final assembly, cables, pair Controller, first drive on the field.",""],["Length","2–3 meetings of 60–90 minutes.",""]],trouble:["A sub-assembly won't fit: compare to the picture — a beam is one hole off.","Motors not responding after assembly: ports don't match the instructions' port map."],exit:["Which sub-assembly did you build?","One thing Flop does that surprised you?"]},
  {n:3,name:"Session 3 · Driving and the game",time:"60–90 min",hw:["brain","motor4","controller"],
   blurb:"Drive Flop on the real field: practice scoring Bean Bags, time a full match, start a driver-rotation log.",do:"Teams run timed driver practice and a first mock match; record scores per driver.",
   know:["A VIQRC match is 60 seconds and in the Teamwork Challenge two robots cooperate — practice with another team.","Driver log: each student's score in 60 seconds, every session. The data picks the driver later, not popularity.","Teach the 'scout' role: one student watches other robots and writes down what works."],mistakes:["Only the best driver drives.","No log → arguments about who drives at the event."],
   sense:"Driver.",decide:"Strategy.",act:"Drive, intake, lift, score.",real:"Motorsport teams log every driver's lap times for the same reason.",stem:"Data-driven decisions; practice curves.",vocab:VOC78,
   quiz:[["How long is a VIQRC match?","60 seconds.",["60 seconds","5 minutes","2 minutes","10 seconds"]],["How is the event driver chosen?","From the driver log data.",["From logged scores","Popularity","Teacher's pick","Oldest student"]],["What's a scout?","Watches other robots and records what works.",["Watches and records other robots","A referee","A spare driver","A parent"]]],
   code:NOCODE,run:[["0–10","Field reset routine; roles: driver, coach, scorer, scout.",""],["10–50","Four 60-second runs per student; log scores; rotate roles.",""],["50–80","Mock Teamwork match with another team; debrief.",""],["Length","60–90 minutes.",""]],trouble:["Bean Bags jam the intake: check the intake spacing against the instructions.","Lift slow: battery under two bars — swap."],exit:["Your best 60-second score?","What did the scout notice?"]},
  {n:4,name:"Session 4 · Game strategy",time:"60–90 min",hw:["brain","motor4","controller"],
   blurb:"Read the scoring deeply: which goals, which order, how to cooperate in the Teamwork Challenge; write a match plan.",do:"Teams map the field, calculate points per scoring option, and write a 60-second plan.",
   know:["Use VEX's 'Game Station' task card: the manual, three questions each, answers in the notebook.","Points-per-second thinking: a high goal is worth more but takes longer. Students calculate, then test.","Teamwork Challenge: the plan must say what the partner robot does."],mistakes:["Plans with no times.","Ignoring the partner."],
   sense:"—",decide:"Strategy.",act:"—",real:"Sports analytics and logistics planning: maximise points per minute under rules.",stem:"Rates, optimisation, constraints.",vocab:VOC78,
   quiz:[["What's points-per-second thinking?","Compare value of a goal with the time it takes.",["Value vs time to score","Scoring as fast as possible","Only high goals","Only low goals"]],["In Teamwork, the plan must include?","What the partner robot does.",["The partner's role","Only your robot","The referee","The audience"]],["Where do rule answers go?","The engineering notebook.",["Engineering notebook","Memory","A chat","Nowhere"]]],
   code:NOCODE,run:[["0–20","Game Station task card: manual + questions.",""],["20–45","Calculate points per option; draw the plan on a field map with times.",""],["45–80","Run the plan three times; adjust; record.",""],["Length","60–90 minutes.",""]],trouble:["Plan takes 90 s: cut the lowest points-per-second step."],exit:["Your plan's first 20 seconds?","Which scoring option has the best points per second?"]},
  {n:5,name:"Session 5 · Improving your robot",time:"2 sessions",hw:["brain","motor4","controller","optical","distance"],
   blurb:"Iterate on Flop: a modification for your strategy, and a first autonomous routine for the Robot Skills autonomous run (sensors help).",do:"Teams make one strategy-driven modification and code a short autonomous routine in VEXcode IQ.",
   know:["One modification tied to the plan (faster intake, wider hopper) — test before/after with the driver log.","Autonomous Skills is a separate 60-second run with no driver. Start simple: drive to a goal and score once, repeatably.","Sensors (Distance, Optical, the Brain's gyro) make autonomous repeatable; without them, battery and floor drift ruin it."],mistakes:["Rebuilding half the robot the week before the event.","Autonomous that works once — test ten times, count successes."],
   sense:"Encoders, gyro, Distance/Optical if used.",decide:"Sequence + conditions.",act:"Drive, intake, lift.",real:"Every racing team's upgrade rule: one change, measured.",stem:"Iteration with data; repeatability; sensors for feedback.",vocab:VOC78,
   quiz:[["How many modifications at a time?","One, tested before/after.",["One, measured","As many as possible","None","Three"]],["What is Autonomous Skills?","A 60-second run with no driver.",["60 s, no driver","Driver with sensors","A written test","Virtual only"]],["How do you know autonomous is reliable?","Ten runs, count successes.",["Ten test runs","It worked once","The code looks right","The coach says so"]]],
   code:{blocks:SQUARE_BLK,py:SQUARE_PY,note:"Start autonomous with a measured path at 40 % velocity; add the gyro to the drivetrain in Devices for accurate turns; then add intake/lift motor blocks at the goal."},
   run:[["Session A","Choose and build the modification; before/after log.",""],["Session B","Autonomous: Stage A path, Stage B score once, 10-run reliability test.",""],["Length","Two 60–90 minute sessions.",""]],trouble:TRB_CODE.concat(["Autonomous drifts: calibrate the gyro at program start; fresh battery."]),exit:["Your modification and its before/after score?","Autonomous: successes out of 10?"]},
  {n:6,name:"Session 6 · Getting ready for your event",time:"60–90 min",hw:["brain","motor4","controller"],
   blurb:"Inspection checklist, pit set-up, the engineering notebook for judges, roles on the day, a packing list.",do:"Teams self-inspect the robot against the rules, prepare the pit display and notebook, assign event roles.",
   know:["Robot inspection happens at every event (size, parts, safety). Do a mock inspection with the checklist from the manual.","Judges interview teams about the notebook and design process — practise a 2-minute 'tell us about your robot'.","Packing list: charged batteries ×2, charger, Controller, tools, spare parts, notebook, laptop with VEXcode, tape."],mistakes:["Arriving with one battery.","Notebook forgotten — it's half the judged awards."],
   sense:"—",decide:"—",act:"—",real:"Pre-flight checklists exist because experts forget things under pressure.",stem:"Checklists, communication, presenting a design.",vocab:VOC78,
   quiz:[["What happens at robot inspection?","Size, parts and safety are checked against the rules.",["Rules check: size, parts, safety","A race","A quiz","A photo"]],["What do judges interview teams about?","The notebook and design process.",["Notebook and design process","Driving speed","Uniforms","Scores only"]],["How many batteries to bring?","At least two, charged, plus charger.",["Two + charger","One","None — provided","Five"]]],
   code:NOCODE,run:[["0–20","Mock inspection with the checklist.",""],["20–45","Judge interview practice in pairs (2 minutes each).",""],["45–70","Pit layout, packing list, roles for the day.",""],["Length","60–90 minutes.",""]],trouble:["Robot oversize: usually the intake extends past the limit — check in the 'starting' configuration."],exit:["One inspection rule your robot nearly failed?","Your role on event day?"]},
  {n:7,name:"Session 7 · Your first event and reflecting on it",time:"Event + 60 min",hw:["brain","motor4","controller"],
   blurb:"Compete (Gold Coast events run at St Vincent's Primary, Clear Island Waters), scout, cooperate, then reflect and set the next goals.",do:"Teams attend an event; afterwards they debrief with the session's reflection prompts and plan the next iteration.",
   know:["On the day: check-in, inspection, practice field, qualification matches, alliance partners rotate. Keep the driver log going.","Teamwork matters: talk to your partner team before each match — 30 seconds of plan beats 60 seconds of chaos.","Afterwards: the reflection session is where the season's learning is captured. Return to earlier sessions to improve."],mistakes:["No one assigned to watch the match schedule.","Skipping the post-event reflection."],
   sense:"—",decide:"—",act:"—",real:"Debriefs after competitions are how teams improve season to season.",stem:"Reflection, goal-setting, iteration.",vocab:VOC78,
   quiz:[["Before a Teamwork match, teams should…?","Agree a plan with the partner team.",["Agree a plan with the partner","Stay silent","Only check battery","Watch other matches"]],["Who watches the match schedule?","An assigned team member.",["An assigned student","Nobody","The referee","The driver"]],["After the event?","Reflect and return to earlier sessions to improve.",["Reflect, then iterate","Pack up the kit for the year","Buy a new robot","Nothing"]]],
   code:NOCODE,run:[["Event","Check-in → inspection → practice → qualifications → finals. Roles as assigned.",""],["Post-event 0–30","Reflection prompts from the session; one page per student.",""],["30–60","Set next goals; pick which session to revisit.",""],["Length","Event day plus one 60-minute session.",""]],trouble:["Robot fails inspection: use the pit time; most fixes take 10 minutes.","Nerves: the practice field is for exactly that — use it."],exit:["Your best match and why?","Which session will you revisit first?"]}
 ]};

root.VEXC = {units:U, BASE};
})(typeof window!=="undefined"?window:module.exports);
