const githubIcon = `<img src="https://img.icons8.com/stickers/25/null/github.png" alt=""/>`

const kofi = 'https://ko-fi.com/lautz97'
const kofiIcon = `<img src="https://img.icons8.com/clouds/50/null/ko-fi.png" alt=""/>`

const linkedin = "https://www.linkedin.com/in/lautz97"
const linkedinIcon = '<img src="https://img.icons8.com/color/50/null/linkedin.png" alt=""/>'

const telegram = 'https://t.me/lautz97'
const telegramIcon = '<img src="https://img.icons8.com/color/50/null/telegram-app--v1.png" alt=""/>'

const email = 'mailto:davide.lauterio@gmail.com'
const emailIcon = '<img src="https://img.icons8.com/plasticine/50/null/apple-mail.png" alt=""/>'

const mailingListForm = 'https://forms.gle/4aj8D76gMXLKKAdKA'
const mailingListIcon = '<img src="https://img.icons8.com/doodle/50/null/newsletter.png" alt=""/>'

const itchIcon = '<img src="img/itchio.svg" alt=""/>'

const protocolBreachItch = 'https://lautz97.itch.io/protocol-breach'

// the switch for the demo launch: set it to true once the demo is live on itch.io
const demoOut = true

const demoHeadline = demoOut ? "PROTOCOL BREACH: THE DEMO IS OUT" : "PROTOCOL BREACH: DEMO COMING SOON"
const demoStatus = demoOut ? "demo out now, full game in development" : "in development, demo coming soon"
const demoLink = `<span class="margin"><a class="cta" href='${protocolBreachItch}' target="_blank" rel="noopener noreferrer">${itchIcon}${demoOut ? "Get the demo on itch.io" : "Follow it on itch.io so you don't miss it"}</a></span>`

// the player's manual of the demo, one PDF per language; listed only once the demo is out
const manualVersion = "0.15.0"
const manualPdf = (language, code) => `<a class="colorlink" href="manual/Protocol_Breach_Manual_v${manualVersion}_${code}.pdf" target="_blank" rel="noopener noreferrer">${language}</a>`
const manualLines = demoOut ? [`<span class="margin"><span class="color2">Manual (PDF, v${manualVersion}): </span>${manualPdf("English", "EN")}<span class="color2"> / </span>${manualPdf("Italiano", "IT")}</span>`] : []

// silent looping clip; with reduced motion it stays still until the visitor presses play
const clipPlayback = matchMedia("(prefers-reduced-motion: reduce)").matches ? "controls" : "autoplay"
const protocolBreachClip = `<video class="clip" ${clipPlayback} muted loop playsinline poster="img/ghost.jpg" src="img/ghost.mp4" aria-label="A ghost moves along the cables of a corporate network"></video>`

// a picture of the game with its caption
function shot(file, caption) {
    return [`<img class="shot" src="img/${file}" alt=""/>`, `<span class="color2">${caption}</span>`, "<br>"]
}

// a social profile: network name and handle in two columns
function networkLink(network, handle, url) {
    return `<span class="margin"><a href="${url}" target="_blank" rel="noopener noreferrer"><span class="network">${network}</span>${handle}</a></span>`
}

// a titled block of lines, omitted entirely when there is nothing to list
function section(title, lines) {
    return lines.length ? [title, "<br>", ...lines, "<br>"] : []
}

// ASCII progress bar, e.g. [##########----------] 50%
function progressBar(percent, width = 20) {
    let filled = Math.round(width * percent / 100)
    return `[${"#".repeat(filled)}${"-".repeat(width - filled)}] ${percent}%`
}

const commandsEnum = {
    help: {
        description: "You have just typed this. Have you already forgotten what it does?",
        cmd: function () {
            let message = []
            message.push("<br>")

            Object.keys(commandsEnum).sort().forEach(k => {
                if (commandsEnum[k].listable) {
                    let name = k.padEnd(16)
                    let desc = commandsEnum[k].description
                    message.push(`<span><pre class="help-row"><span class="command">${name}</span>${desc}</pre></span>`)
                }
            });

            message.push("<br>")
            message.push(`<span class="creditsText">Tip: press Tab to autocomplete a command, arrows to browse the history.</span>`)
            message.push(`<a href="https://icons8.it/" class="creditsText colorlink">Icons by Icons8.</a>`)
            message.push("<br>")
            loopLines(message, "color2 margin", 80);
        },
        listable: true
    },

    whoami: {
        description: "Information about the guest.",
        cmd: function () {
            addLine("<span>Nice philosophical question.</span>", "error margin", 2);
        },
        listable: true
    },

    whoislautz: {
        description: "Information about the author.",
        cmd: function () {
            loopLines([...commandsEnum.whoislautz.textArray(),], "", 80)
        },
        listable: true,
        // neofetch-style card: ASCII logo on the left, key/value pairs on the right
        card: () => {
            const logo = [
                " .--------------. ",
                " | .----------. | ",
                " | | &gt;_       | | ",
                " | | lautz97  | | ",
                " | |          | | ",
                " | '----------' | ",
                " '-----.  .-----' ",
                "   ____|__|____   ",
                "  '------------'  ",
            ]
            const field = (key, value) => `<span class="fetch-key">${key}</span><span class="fetch-value color2">${value}</span>`
            const projects = commandsEnum.activeprojects.names
            const swatches = ["#519975", "#73ABAD", "#60db97", "#B89076", "#9C8394", "#DCDCCC"]
                .map(c => `<span class="swatch" style="background:${c}"></span>`).join("")
            const info = [
                `<span class="headline">lautz97</span><span class="color2">@</span><span class="headline">github.io</span>`,
                `<span class="color2">-----------------</span>`,
                field("Name", "Davide Lauterio"),
                field("Role", "Security Engineer"),
                field("Also", "Game developer"),
                field("Degree", "M.Sc. Computer and Systems Engineering"),
                field("&nbsp;", "B.Sc. Information Engineering"),
                projects.length
                    ? `<span class="fetch-key">Project</span><span class="fetch-value">` + projects.map(n => `<span class="command">${n}</span>`).join(", ") + "</span>"
                    : field("Project", "nothing public right now"),
                swatches,
            ]
            return logo.map((line, i) => `<span class="fetch-logo">${line}  </span>${info[i] || ""}`)
        },
        textArray: () => [
            "<br>",
            ...commandsEnum.whoislautz.card(),
            "<br>",
            "<span class='color2'>If you want to support me: </span>",
            ...commandsEnum.support.textArray(),
            "<span class='color2'>If I got you interested, you can contact me for more information</span>",
            ...commandsEnum.social.textArray(),
        ]
    },

    history: {
        description: "Show commands history",
        cmd: function () {
            addLine("<br>", "", 0);
            loopLines(commands, "command", 80);
            addLine("<br>", "command", 80 * commands.length + 50);
        },
        listable: true
    },

    clear: {
        description: "Clear terminal screen",
        cmd: function () {
            setTimeout(function () {
                terminal.innerHTML = '<a id="before"></a>';
                before = document.getElementById("before");
            }, 1);
            commandsEnum.banner.cmd();
        },
        listable: true
    },

    banner: {
        description: "Display website banner",
        cmd: function () {
            let banner = [
                "<br>",
                //https://patorjk.com/software/taag/#p=display&f=3D-ASCII&t=Lautz
                '<span class="ascii">   ___       ________  ___  ___  _________  ________                         </span>',
                '<span class="ascii">  |\\  \\     |\\   __  \\|\\  \\|\\  \\|\\___   ___\\\\_____  \\            </span>',
                '<span class="ascii">  \\ \\  \\    \\ \\  \\|\\  \\ \\  \\\\\\  \\|___ \\  \\_|\\|___/  /|       </span>',
                '<span class="ascii">   \\ \\  \\    \\ \\   __  \\ \\  \\\\\\  \\   \\ \\  \\     /  / /         </span>',
                '<span class="ascii">    \\ \\  \\____\\ \\  \\ \\  \\ \\  \\\\\\  \\   \\ \\  \\   /  /_/__      </span>',
                '<span class="ascii">     \\ \\_______\\ \\__\\ \\__\\ \\_______\\   \\ \\__\\ |\\________\\      </span>',
                '<span class="ascii">      \\|_______|\\|__|\\|__|\\|_______|    \\|__|  \\|_______|              </span>',
                '<span class="ascii">                                                                             </span>',
                `<span class="color2">Hi, I'm Lautz97, a solo dev from Italy. Type a command, or tap one below.</span>`,
                "<br>",
                ...commandsEnum.protocolbreachnews.textArray(),
                "<br/>",
            ];
            loopLines(banner, "", 80);
        },
        listable: true
    },

    exit: {
        description: "Close this website",
        cmd: function () {
            addLine("3...", "command margin", 80);
            setTimeout(() => {
                addLine("2...", "command margin", 80);
                setTimeout(() => {
                    addLine("1...", "command margin", 80);
                    setTimeout(() => {
                        addLine("CLOSING...", "command margin", 80);
                        setTimeout(() => {
                            window.close()
                            addLine("Oh...wait...I cannot close windows that were not open by a script like me :(", "command margin", 80);
                        }, 250)
                    }, 500)
                }, 500)
            }, 500)
        },
        listable: true
    },

    social: {
        description: "Contact information and social networks",
        cmd: function () {
            loopLines([...commandsEnum.social.textArray()], "", 90)
        },
        listable: true,
        textArray: () => [
            "<br>",
            `<span class="colorlink">Follow the game</span>`,
            networkLink("Instagram", "@protocolbreachgame", "https://www.instagram.com/protocolbreachgame/"),
            networkLink("Threads", "@protocolbreachgame", "https://www.threads.com/@protocolbreachgame"),
            networkLink("Facebook", "Protocol Breach", "https://www.facebook.com/profile.php?id=61597788335578"),
            networkLink("itch.io", "protocol-breach", protocolBreachItch),
            "<br>",
            `<span class="colorlink">Follow me</span>`,
            networkLink("Bluesky", "@lautz97", "https://bsky.app/profile/lautz97.bsky.social"),
            networkLink("Ko-fi", "lautz97", kofi),
            "<br>",
            `<span class="colorlink">Contact me</span>`,
            `<span class="color2 margin"><a href='${email}' target="_blank" rel="noopener noreferrer">${emailIcon}Send me an email</a></span>`,
            `<span class="color2 margin"><a href='${telegram}' target="_blank" rel="noopener noreferrer">${telegramIcon}Reach me on Telegram</a></span>`,
            `<span class="color2 margin"><a href='${mailingListForm}' target="_blank" rel="noopener noreferrer">${mailingListIcon}or send me your mail address to receive updates on my projects.</a></span>`,
            `<span class="color2 margin"><a href='${linkedin}' target="_blank" rel="noopener noreferrer">${linkedinIcon}... or if you really want to, on LinkedIn</a></span>`,
            "<br>",
        ],
    },

    support: {
        description: "Buy me a coffee!",
        cmd: function () {
            addLine("Opening ko-fi &lt;3 Thanks bud!", "color2 margin", 80);
            window.open(kofi, '_blank', 'noopener,noreferrer')
        },
        listable: true,
        textArray: () => [
            "<br>",
            `<span class="color2 margin"><a href='${kofi}' target="_blank" rel="noopener noreferrer">${kofiIcon}Buy me a coffee on Ko-fi</a></span>`,
            "<br>",
        ],
    },

    projects: {
        description: "List of projects made fully or partially by Lautz97",
        cmd: function () {
            loopLines([...commandsEnum.projects.textArray()], "", 90)
        },
        textArray: () => [
            ...section(`<span class="color2">Projects currently in progress: </span>`, commandsEnum.activeprojects.textArray()),
            ...section(`<span class="color2">Completed or paused projects: </span>`, commandsEnum.completedprojects.textArray()),
            ...section(`<span class="color2">Archived projects: </span>`, commandsEnum.archivedprojects.textArray()),
        ],
        listable: true
    },

    error: {
        description: "error",
        cmd: function () {
            addLine("<span class=\"inherit\">Command not found. For a list of commands, ask for <span class=\"command\">help</span>.</span>", "error", 100);
        },
        listable: false
    },

    lautz97: {
        cmd: function () {
            commandsEnum.whoislautz.cmd()
        },
        listable: false
    },

    protocolbreachnews: {
        cmd: function () {
            loopLines([...commandsEnum.protocolbreachnews.textArray()], "", 90)
        },
        textArray: () => [
            `<span class="headline">${demoHeadline}</span>`,
            `<span class="color2">A silent cyber heist inside a corporate network.</span>`,
            protocolBreachClip,
            demoLink,
            ...manualLines,
        ],
        listable: false
    },

    tetriwall: {
        completable: true,
        cmd: function () {
            loopLines([...commandsEnum.tetriwall.textArray()], "", 90)
        },
        textArray: () => [
            `<span class="colorlink">Tetriwall</span>`,
            `<span class="color2 margin">Abandoned for lack of time: the last version is still available on itch.io.</span>`,
            `<span class="color2 margin"><a href='https://lautz97.itch.io/tetriwall' target="_blank" rel="noopener noreferrer">${itchIcon}Download it for free on itch.io</a></span>`,
            `<span class="color2 margin"><a href='https://github.com/Lautz97/TetriWall' target="_blank" rel="noopener noreferrer">${githubIcon}Open on GitHub</a></span>`,
        ],
        listable: false
    },


    guessit: {
        completable: true,
        cmd: function () {
            loopLines([...commandsEnum.guessit.textArray()], "", 90)
        },
        textArray: () => [
            `<span class="colorlink">GuessIt</span>`,
            `<span class="color2 margin">A Mastermind replica for Android, an old experiment.</span>`,
            `<span class="color2 margin"><a href='https://github.com/Lautz97/guessIt' target="_blank" rel="noopener noreferrer">${githubIcon}Open on GitHub</a></span>`,
        ],
        listable: false
    },

    protocolbreach: {
        description: "The game I'm making: a silent cyber heist.",
        cmd: function () {
            loopLines([...commandsEnum.protocolbreach.textArray(), "<br>"], "", 90)
        },
        summary: `<span class="margin"><span class="command">protocolbreach</span> <span class="color2">- a silent cyber heist inside a corporate network</span></span>`,
        textArray: () => [
            "<br>",
            `<span class="colorlink">Protocol Breach</span>`,
            `<span class="color2 margin">A silent cyber heist inside a corporate network.</span>`,
            `<span class="color2 margin">Tactical, real-time, roguelite.</span>`,
            "<br>",
            `<span class="color2 margin">Explore the network, take only what you need, and vanish without a trace.</span>`,
            `<span class="color2 margin">Every move leaves a trace. Sentries patrol the cables.</span>`,
            `<span class="color2 margin">Your way out is the chain of shells you built on the way in.</span>`,
            "<br>",
            `<span class="margin"><span class="color2">Status: </span>${demoStatus}</span>`,
            `<span class="margin"><span class="color2">Made by: </span>Lautz97, with Godot</span>`,
            "<br>",
            demoLink,
            ...manualLines,
            `<span class="margin"><span class="color2">See it: </span><span class="command">gallery</span></span>`,
        ],
        listable: true
    },

    gallery: {
        description: "Pictures from Protocol Breach.",
        cmd: function () {
            loopLines(["<br>", ...commandsEnum.gallery.textArray()], "", 90)
        },
        textArray: () => [
            ...shot("network.jpg", "Every contract, a different corporate network"),
            ...shot("breach.jpg", "Breaching a shell, against the clock"),
            ...shot("sentinel.jpg", "A sentry guards the way. Go around it."),
            ...shot("jackout.jpg", "Out, with the trace at 44%"),
        ],
        listable: true
    },

    activeprojects: {
        cmd: function () {
            commandsEnum.error.cmd()
        },
        // commands of the projects in progress; the section is hidden while empty
        names: ["protocolbreach"],
        textArray: () => commandsEnum.activeprojects.names.map(n => commandsEnum[n].summary),
        listable: false
    },

    completedprojects: {
        cmd: function () {
            commandsEnum.error.cmd()
        },
        // the section is hidden while empty
        textArray: () => [],
        listable: false
    },

    archivedprojects: {
        cmd: function () {
            commandsEnum.error.cmd()
        },
        textArray: () => [
            ...commandsEnum.tetriwall.textArray(),
            "<br>",
            ...commandsEnum.guessit.textArray(),
        ],
        listable: false
    },

    // easter eggs: not listed in help and not completed with Tab

    sudo: {
        cmd: function () {
            addLine("guest is not in the sudoers file. This incident will be reported.", "error margin", 80);
        },
        listable: false
    },

    ls: {
        cmd: function () {
            addLine("projects/  social/  secrets.txt", "color2 margin", 80);
        },
        listable: false
    },

    cat: {
        cmd: function (args) {
            let file = (args && args[0]) || ""
            if (file === "secrets.txt") {
                addLine("Nice try. The secrets are in the breach minigame.", "color2 margin", 80);
            } else if (file === "") {
                addLine("cat: missing file operand", "error margin", 80);
            } else {
                addLine(`cat: ${escapeHtml(file)}: No such file or directory`, "error margin", 80);
            }
        },
        listable: false
    },

    pwd: {
        cmd: function () {
            addLine("/home/guest", "color2 margin", 80);
        },
        listable: false
    },

    rm: {
        cmd: function () {
            addLine("rm: permission denied. Nice try, though.", "error margin", 80);
        },
        listable: false
    },

    vim: {
        cmd: function () {
            addLine("You are now trapped in vim. Just kidding: press Esc to start over.", "color2 margin", 80);
        },
        listable: false
    },

    hack: {
        cmd: function () {
            loopLines([
                "<span class='color2'>JACK_IN... connected to 10.0.0.1</span>",
                `<span class='color2'>Breaching node corp-gw-01   </span>${progressBar(35, 12)}`,
                `<span class='color2'>Breaching node corp-gw-01   </span>${progressBar(100, 12)}`,
                "<span class='color2'>Pivot established. Moving ghost to fileserver-02...</span>",
                "<span class='headline'>TRACE DETECTED. SECURITY LEVEL: LOCKDOWN</span>",
                "<span class='color2'>JACK OUT. You got away, this time.</span>",
                "<br>",
                `<span class="color2">Want to do it for real? Type </span><span class="command">protocolbreach</span><span class="color2">.</span>`,
                "<br>",
            ], "margin", 400)
        },
        listable: false
    },
}
