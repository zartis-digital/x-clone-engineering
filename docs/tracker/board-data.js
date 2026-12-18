window.BOARD = {
  "project": {
    "key": "XC",
    "name": "X Clone"
  },
  "nextNumber": 32,
  "items": [
    {
      "key": "XC-1",
      "type": "Epic",
      "title": "Accounts and sign-in",
      "description": "Lets people create an account and sign in with an email and password, and keeps the rest of the app behind sign-in. Anyone who is not signed in only sees the sign-in and sign-up screens. This comes first because every other part of the app depends on a signed-in user.\n\nCovers: R1 sign-up, R2 sign-in, R3 sign-in gate, NF4 security of access\n\nSource: docs/epics/x-clone-v3-epics.md#epic-1-accounts-and-sign-in",
      "acceptanceCriteria": [],
      "parent": null,
      "status": "New",
      "source": "docs/epics/x-clone-v3-epics.md#epic-1-accounts-and-sign-in",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-1/design.md",
        "screens": [
          {
            "title": "Sign up",
            "html": "docs/designs/XC-1/sign-up.html"
          },
          {
            "title": "Sign in",
            "html": "docs/designs/XC-1/sign-in.html"
          }
        ]
      }
    },
    {
      "key": "XC-2",
      "type": "Epic",
      "title": "Home timeline and posting",
      "description": "Delivers the core read-and-write loop: a newest-first timeline that keeps loading as the user scrolls, with each tweet showing author, time, text and optional image. Users can also post a short tweet with one optional image and see it at the top straight away.\n\nCovers: R4 timeline, R5 infinite scroll, R6 tweet display, R7 posting with optional image, R8 new tweet appears at top\n\nSource: docs/epics/x-clone-v3-epics.md#epic-2-home-timeline-and-posting",
      "acceptanceCriteria": [],
      "parent": null,
      "status": "New",
      "source": "docs/epics/x-clone-v3-epics.md#epic-2-home-timeline-and-posting",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-2/design.md",
        "screens": [
          {
            "title": "Home timeline",
            "html": "docs/designs/XC-2/home-timeline.html"
          },
          {
            "title": "Post a tweet",
            "html": "docs/designs/XC-2/compose.html"
          }
        ]
      }
    },
    {
      "key": "XC-3",
      "type": "Epic",
      "title": "Likes, retweets and replies",
      "description": "Lets users react to other people's tweets with one-tap like and retweet (and one-tap undo), with counts that update immediately, and reply to a tweet with replies shown right under it in the timeline. Together these make up the \"react to others\" part of the core loop.\n\nCovers: R9 like, R10 retweet, R11 instant counts, R12 inline replies, NF1 responsiveness\n\nSource: docs/epics/x-clone-v3-epics.md#epic-3-likes-retweets-and-replies",
      "acceptanceCriteria": [],
      "parent": null,
      "status": "New",
      "source": "docs/epics/x-clone-v3-epics.md#epic-3-likes-retweets-and-replies",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-3/design.md",
        "screens": [
          {
            "title": "Like and retweet",
            "html": "docs/designs/XC-3/like-retweet.html"
          },
          {
            "title": "Reply inline",
            "html": "docs/designs/XC-3/inline-replies.html"
          }
        ]
      }
    },
    {
      "key": "XC-4",
      "type": "Epic",
      "title": "Theming and device support",
      "description": "Makes the app look polished in both light and dark mode and work well on desktop and mobile browsers. It cuts across the other epics, so it is kept separate to make sure it gets its own attention.\n\nCovers: R13 light and dark mode, R14 desktop and mobile browsers, NF2 browser support, NF3 visual quality\n\nSource: docs/epics/x-clone-v3-epics.md#epic-4-theming-and-device-support",
      "acceptanceCriteria": [],
      "parent": null,
      "status": "New",
      "source": "docs/epics/x-clone-v3-epics.md#epic-4-theming-and-device-support",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-4/design.md",
        "screens": [
          {
            "title": "Light, dim and dark",
            "html": "docs/designs/XC-4/themes.html"
          },
          {
            "title": "On a phone",
            "html": "docs/designs/XC-4/phone.html"
          }
        ]
      }
    },
    {
      "key": "XC-5",
      "type": "Story",
      "title": "Sign up",
      "description": "As a new visitor, I want to sign up with my email and a password, so that I can start using the app.\n\nSource: docs/stories/x-clone-v3-epic-1-stories.md#story-11-sign-up",
      "acceptanceCriteria": [
        "I can create an account by entering an email and a password.",
        "After signing up, I am signed in and taken into the app.",
        "If the email is already used or the details are invalid, I see a clear message and no account is created."
      ],
      "parent": "XC-1",
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-v3-epic-1-stories.md#story-11-sign-up",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-1/design.md",
        "screens": [
          {
            "title": "Sign up",
            "html": "docs/designs/XC-1/sign-up.html"
          }
        ]
      }
    },
    {
      "key": "XC-6",
      "type": "Story",
      "title": "Sign in",
      "description": "As a returning user, I want to sign in with my email and password, so that I can get back to my timeline.\n\nSource: docs/stories/x-clone-v3-epic-1-stories.md#story-12-sign-in",
      "acceptanceCriteria": [
        "I can sign in by entering my email and password.",
        "After signing in, I am taken to the home timeline.",
        "If my email or password is wrong, I see a clear message and stay signed out."
      ],
      "parent": "XC-1",
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-v3-epic-1-stories.md#story-12-sign-in",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-1/design.md",
        "screens": [
          {
            "title": "Sign in",
            "html": "docs/designs/XC-1/sign-in.html"
          }
        ]
      }
    },
    {
      "key": "XC-7",
      "type": "Story",
      "title": "Keep the app behind sign-in",
      "description": "As a visitor who is not signed in, I want to only see the sign-in and sign-up screens, so that the rest of the app stays private to signed-in users.\n\nSource: docs/stories/x-clone-v3-epic-1-stories.md#story-13-keep-the-app-behind-sign-in",
      "acceptanceCriteria": [
        "When I am not signed in, I can only see the sign-in and sign-up screens.",
        "If I open any other page while signed out, I am sent to the sign-in screen."
      ],
      "parent": "XC-1",
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-v3-epic-1-stories.md#story-13-keep-the-app-behind-sign-in",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-1/design.md",
        "screens": [
          {
            "title": "Sign up",
            "html": "docs/designs/XC-1/sign-up.html"
          },
          {
            "title": "Sign in",
            "html": "docs/designs/XC-1/sign-in.html"
          }
        ]
      }
    },
    {
      "key": "XC-8",
      "type": "Story",
      "title": "Scroll the home timeline",
      "description": "As a signed-in user, I want to scroll a timeline of the newest tweets from everyone, so that I can see what people are posting.\n\nSource: docs/stories/x-clone-v3-epic-2-stories.md#story-21-scroll-the-home-timeline",
      "acceptanceCriteria": [
        "The home timeline shows tweets from all users, newest first.",
        "More tweets load automatically as I scroll, with no \"next page\" button.",
        "Each tweet shows the author's name and handle, when it was posted, the text, and the image if there is one.",
        "If there are no tweets yet, I see a simple empty message."
      ],
      "parent": "XC-2",
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-v3-epic-2-stories.md#story-21-scroll-the-home-timeline",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-2/design.md",
        "screens": [
          {
            "title": "Home timeline",
            "html": "docs/designs/XC-2/home-timeline.html"
          }
        ]
      }
    },
    {
      "key": "XC-9",
      "type": "Story",
      "title": "Post a tweet",
      "description": "As a signed-in user, I want to write a short tweet and optionally attach one image, so that I can share what I'm up to.\n\nSource: docs/stories/x-clone-v3-epic-2-stories.md#story-22-post-a-tweet",
      "acceptanceCriteria": [
        "I can type a tweet and post it, with or without one image.",
        "My new tweet appears at the top of my timeline straight away.",
        "I cannot post an empty tweet.",
        "If the tweet is too long or the image is not allowed, I see a clear message (the length and image limits are Not known yet)."
      ],
      "parent": "XC-2",
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-v3-epic-2-stories.md#story-22-post-a-tweet",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-2/design.md",
        "screens": [
          {
            "title": "Home timeline",
            "html": "docs/designs/XC-2/home-timeline.html"
          },
          {
            "title": "Post a tweet",
            "html": "docs/designs/XC-2/compose.html"
          }
        ]
      }
    },
    {
      "key": "XC-10",
      "type": "Story",
      "title": "Like and unlike a tweet",
      "description": "As a signed-in user, I want to like a tweet with one tap and undo it with one tap, so that I can react quickly.\n\nSource: docs/stories/x-clone-v3-epic-3-stories.md#story-31-like-and-unlike-a-tweet",
      "acceptanceCriteria": [
        "Tapping like once likes the tweet; tapping again removes my like.",
        "The like count and the button state update immediately, even on a slow connection.",
        "If saving my like fails, the count goes back to what it was and I see a message."
      ],
      "parent": "XC-3",
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-v3-epic-3-stories.md#story-31-like-and-unlike-a-tweet",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-3/design.md",
        "screens": [
          {
            "title": "Like and retweet",
            "html": "docs/designs/XC-3/like-retweet.html"
          }
        ]
      }
    },
    {
      "key": "XC-11",
      "type": "Story",
      "title": "Retweet and undo a retweet",
      "description": "As a signed-in user, I want to retweet a tweet with one tap and undo it with one tap, so that I can share it with others.\n\nSource: docs/stories/x-clone-v3-epic-3-stories.md#story-32-retweet-and-undo-a-retweet",
      "acceptanceCriteria": [
        "Tapping retweet once retweets the tweet; tapping again undoes it.",
        "The retweet count and the button state update immediately, even on a slow connection.",
        "If saving my retweet fails, the count goes back to what it was and I see a message."
      ],
      "parent": "XC-3",
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-v3-epic-3-stories.md#story-32-retweet-and-undo-a-retweet",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-3/design.md",
        "screens": [
          {
            "title": "Like and retweet",
            "html": "docs/designs/XC-3/like-retweet.html"
          }
        ]
      }
    },
    {
      "key": "XC-12",
      "type": "Story",
      "title": "Reply to a tweet inline",
      "description": "As a signed-in user, I want to reply to a tweet and see replies right under it, so that I can join the conversation without leaving the timeline.\n\nSource: docs/stories/x-clone-v3-epic-3-stories.md#story-33-reply-to-a-tweet-inline",
      "acceptanceCriteria": [
        "I can write a reply to a tweet from the timeline.",
        "Replies appear directly under that tweet in the timeline, without opening a separate page.",
        "I cannot post an empty reply."
      ],
      "parent": "XC-3",
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-v3-epic-3-stories.md#story-33-reply-to-a-tweet-inline",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-3/design.md",
        "screens": [
          {
            "title": "Reply inline",
            "html": "docs/designs/XC-3/inline-replies.html"
          }
        ]
      }
    },
    {
      "key": "XC-13",
      "type": "Story",
      "title": "Switch between light and dark mode",
      "description": "As a user, I want to use the app in light or dark mode, so that it is comfortable to read in any setting.\n\nSource: docs/stories/x-clone-v3-epic-4-stories.md#story-41-switch-between-light-and-dark-mode",
      "acceptanceCriteria": [
        "I can choose between light mode and dark mode.",
        "Every screen looks polished in both modes, with text and images easy to read.",
        "The app remembers my choice the next time I open it."
      ],
      "parent": "XC-4",
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-v3-epic-4-stories.md#story-41-switch-between-light-and-dark-mode",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-4/design.md",
        "screens": [
          {
            "title": "Light, dim and dark",
            "html": "docs/designs/XC-4/themes.html"
          }
        ]
      }
    },
    {
      "key": "XC-14",
      "type": "Story",
      "title": "Use the app on desktop and mobile browsers",
      "description": "As a user, I want the app to work on both my laptop and my phone's browser, so that I can use it wherever I am.\n\nSource: docs/stories/x-clone-v3-epic-4-stories.md#story-42-use-the-app-on-desktop-and-mobile-browsers",
      "acceptanceCriteria": [
        "All the app's screens and actions work in desktop and mobile browsers.",
        "On a phone-sized screen, nothing is cut off and I can use it without zooming."
      ],
      "parent": "XC-4",
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-v3-epic-4-stories.md#story-42-use-the-app-on-desktop-and-mobile-browsers",
      "created": "2026-11-12T10:00",
      "updated": "2026-11-12T10:00",
      "updates": 0,
      "design": {
        "note": "docs/designs/XC-4/design.md",
        "screens": [
          {
            "title": "On a phone",
            "html": "docs/designs/XC-4/phone.html"
          }
        ]
      }
    },
    {
      "key": "XC-15",
      "type": "Epic",
      "title": "Creating a poll in the composer",
      "description": "The author's side of the feature. The existing tweet composer gains an optional poll editor: two to four options, and a choice of how long voting stays open. Posting is unchanged - the poll travels with the tweet and the tweet appears at the top of the timeline straight away, exactly as a tweet with an image does today.\n\nDone when: An author can write a tweet, attach a poll of 2-4 options with a closing time, post it, and see it at the top of their timeline - and can still post an ordinary tweet with no poll.\n\nCovers: R1, R2, R3\n\nSource: docs/epics/x-clone-polls-epics.md#epic-1-creating-a-poll-in-the-composer",
      "acceptanceCriteria": [],
      "parent": null,
      "design": {
        "note": "docs/designs/XC-15/design.md",
        "screens": [
          {
            "title": "Composer with a poll",
            "html": "docs/designs/XC-15/composer-poll.html"
          },
          {
            "title": "A posted poll in the timeline",
            "html": "docs/designs/XC-15/poll-posted.html"
          }
        ]
      },
      "status": "New",
      "source": "docs/epics/x-clone-polls-epics.md#epic-1-creating-a-poll-in-the-composer",
      "created": "2026-12-18T08:24",
      "updated": "2026-12-18T08:24",
      "updates": 0
    },
    {
      "key": "XC-16",
      "type": "Epic",
      "title": "Voting and results in the timeline",
      "description": "The reader's side, all inside the existing tweet card. Before voting, an open poll shows its options and how long is left, with no counts. One tap casts a vote - once per account, and final - after which the options become bars with percentages. A closed poll shows those results to everyone, voter or not, and is no longer tappable. Voters are never named, and a poll tweet still likes, retweets and replies like any other tweet.\n\nDone when: A signed-in reader can vote once in an open poll, immediately sees the results as bars with percentages, cannot vote again or undo, sees a closed poll's results without having voted, and finds no voter named anywhere.\n\nCovers: R4, R5, R6, R7, R8, R10, R11\n\nSource: docs/epics/x-clone-polls-epics.md#epic-2-voting-and-results-in-the-timeline",
      "acceptanceCriteria": [],
      "parent": null,
      "design": {
        "note": "docs/designs/XC-16/design.md",
        "screens": [
          {
            "title": "A poll before you vote",
            "html": "docs/designs/XC-16/poll-unvoted.html"
          },
          {
            "title": "A poll after you vote",
            "html": "docs/designs/XC-16/poll-voted.html"
          },
          {
            "title": "A closed poll",
            "html": "docs/designs/XC-16/poll-closed.html"
          }
        ]
      },
      "status": "New",
      "source": "docs/epics/x-clone-polls-epics.md#epic-2-voting-and-results-in-the-timeline",
      "created": "2026-12-18T08:24",
      "updated": "2026-12-18T08:24",
      "updates": 0
    },
    {
      "key": "XC-17",
      "type": "Epic",
      "title": "Live results",
      "description": "The one capability the product has never had: a card already on screen changing because of someone else's action. An open poll's bars and percentages move as other people vote, without the reader reloading or scrolling, and the server's totals always win over anything shown optimistically. Kept as its own epic because its transport is undecided (see ADR-002) and it is the PRD's largest unknown - it can be deferred without blocking Epics 1, 2 and 4.\n\nDone when: A vote cast by someone else is reflected on an open poll a reader is looking at, without them reloading or scrolling, and the displayed totals match the server's.\n\nCovers: R9\n\nSource: docs/epics/x-clone-polls-epics.md#epic-3-live-results",
      "acceptanceCriteria": [],
      "parent": null,
      "design": {
        "note": "docs/designs/XC-17/design.md",
        "screens": [
          {
            "title": "Live results",
            "html": "docs/designs/XC-17/poll-live.html"
          }
        ]
      },
      "status": "New",
      "source": "docs/epics/x-clone-polls-epics.md#epic-3-live-results",
      "created": "2026-12-18T08:24",
      "updated": "2026-12-18T08:24",
      "updates": 0
    },
    {
      "key": "XC-18",
      "type": "Epic",
      "title": "The poll card everywhere",
      "description": "The cross-cutting quality of the new card: it must be legible and deliberate in both light and dark, usable from the keyboard and understandable to a screen reader (options, whether you have voted, open or closed, each option's share), and readable and tappable at phone width with four options. Styled only by the app's existing design kit, with no theme-specific gaps.\n\nDone when: The poll card - unvoted, voted and closed - is correct in light and dark, operable by keyboard, announced in full by a screen reader, and usable at phone width with 4 options.\n\nCovers: R12, R13, R14\n\nSource: docs/epics/x-clone-polls-epics.md#epic-4-the-poll-card-everywhere",
      "acceptanceCriteria": [],
      "parent": null,
      "design": {
        "note": "docs/designs/XC-18/design.md",
        "screens": [
          {
            "title": "The poll card in every theme",
            "html": "docs/designs/XC-18/poll-themes.html"
          },
          {
            "title": "Keyboard and screen reader",
            "html": "docs/designs/XC-18/poll-keyboard.html"
          },
          {
            "title": "A poll at phone width",
            "html": "docs/designs/XC-18/poll-phone.html"
          }
        ]
      },
      "status": "New",
      "source": "docs/epics/x-clone-polls-epics.md#epic-4-the-poll-card-everywhere",
      "created": "2026-12-18T08:24",
      "updated": "2026-12-18T08:24",
      "updates": 0
    },
    {
      "key": "XC-19",
      "type": "Story",
      "title": "Add a poll to a tweet",
      "description": "As a signed-in user, I want to attach a poll of two to four options to the tweet I'm writing, so that I can ask my followers a question they can answer in one tap instead of in a reply.\n\nCovers: R1\n\nSource: docs/stories/x-clone-polls-epic-1-stories.md#story-11-add-a-poll-to-a-tweet",
      "acceptanceCriteria": [
        "From the composer I can open a poll editor, type my options, and the tweet I post shows exactly the options I typed, in the order I typed them",
        "The editor starts with two empty options and lets me add more up to four; at four, no control to add another is offered",
        "I can remove options back down to two; at two, no control to remove one is offered",
        "I can close the poll editor again and post an ordinary tweet with no poll on it",
        "The poll editor can be opened, filled in and closed with the keyboard alone, and a screen reader announces each option field and the add and remove controls"
      ],
      "parent": "XC-15",
      "design": {
        "note": "docs/designs/XC-15/design.md",
        "screens": [
          {
            "title": "Composer with a poll",
            "html": "docs/designs/XC-15/composer-poll.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-1-stories.md#story-11-add-a-poll-to-a-tweet",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-20",
      "type": "Story",
      "title": "Choose how long voting stays open",
      "description": "As a signed-in user, I want to choose how long my poll stays open before I post it, so that I get my answer within a time that suits the question.\n\nCovers: R2\n\nSource: docs/stories/x-clone-polls-epic-1-stories.md#story-12-choose-how-long-voting-stays-open",
      "acceptanceCriteria": [
        "While the poll editor is open I can choose how long voting stays open, from the durations the app offers (the exact list is Not known yet - an open question in the PRD)",
        "The duration I chose is still the one shown after I add, edit or remove an option",
        "A poll I never set a duration on still posts with a duration, and I can see which one before I post",
        "Once the tweet is posted, the poll shows a closing time that does not change afterwards",
        "The duration control is operable by keyboard alone, and a screen reader announces the duration currently chosen"
      ],
      "parent": "XC-15",
      "dependsOn": [
        "XC-19"
      ],
      "design": {
        "note": "docs/designs/XC-15/design.md",
        "screens": [
          {
            "title": "Composer with a poll",
            "html": "docs/designs/XC-15/composer-poll.html"
          },
          {
            "title": "A posted poll in the timeline",
            "html": "docs/designs/XC-15/poll-posted.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-1-stories.md#story-12-choose-how-long-voting-stays-open",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-21",
      "type": "Story",
      "title": "Post a tweet with its poll",
      "description": "As a signed-in user, I want my poll tweet to post and appear like any other tweet, so that my followers see the question straight away in the timeline they already read.\n\nCovers: R3\n\nSource: docs/stories/x-clone-polls-epic-1-stories.md#story-13-post-a-tweet-with-its-poll",
      "acceptanceCriteria": [
        "A tweet with a poll posts the same way as any other tweet and appears at the top of my timeline straight away",
        "The posted tweet shows my name, my handle, when it was posted, my text and the poll's options",
        "While fewer than two options have any text in them, I cannot post the tweet, and the composer tells me why",
        "If posting fails, my text, my options and my chosen duration are all still in the composer so I can try again",
        "A screen reader announces both the reason I cannot post yet and any posting failure"
      ],
      "parent": "XC-15",
      "dependsOn": [
        "XC-19"
      ],
      "design": {
        "note": "docs/designs/XC-15/design.md",
        "screens": [
          {
            "title": "Composer with a poll",
            "html": "docs/designs/XC-15/composer-poll.html"
          },
          {
            "title": "A posted poll in the timeline",
            "html": "docs/designs/XC-15/poll-posted.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-1-stories.md#story-13-post-a-tweet-with-its-poll",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-22",
      "type": "Story",
      "title": "See a poll's options before I vote",
      "description": "As a signed-in user scrolling the timeline, I want to see a poll's options and how long is left before I answer, so that I can read all the choices before committing to one.\n\nCovers: R4, R11\n\nSource: docs/stories/x-clone-polls-epic-2-stories.md#story-21-see-a-polls-options-before-i-vote",
      "acceptanceCriteria": [
        "A tweet with a poll I haven't voted in shows its options as tappable choices inside the tweet card, along with how long voting is still open",
        "No percentages, bars or vote counts are shown anywhere on the card before I vote",
        "The tweet's author, handle, time, text and image behave exactly as on a tweet without a poll, and its like, retweet and reply controls work the same way",
        "A poll whose options are long enough to wrap still shows every option in full, without hiding any of them",
        "A screen reader reads out the question, every option and the time remaining, and I can move between the options with the keyboard"
      ],
      "parent": "XC-16",
      "design": {
        "note": "docs/designs/XC-16/design.md",
        "screens": [
          {
            "title": "A poll before you vote",
            "html": "docs/designs/XC-16/poll-unvoted.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-2-stories.md#story-21-see-a-polls-options-before-i-vote",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-23",
      "type": "Story",
      "title": "Vote in a poll",
      "description": "As a signed-in user, I want to answer a poll with one tap, so that I can take part without writing a reply.\n\nCovers: R5, R6\n\nSource: docs/stories/x-clone-polls-epic-2-stories.md#story-22-vote-in-a-poll",
      "acceptanceCriteria": [
        "Tapping an option casts my vote and the card changes to show the results straight away",
        "After voting I can still tell which option was mine when I come back to the tweet later",
        "There is no control anywhere on the card to change my vote or take it back",
        "If my vote doesn't reach the server, the card tells me and leaves the options tappable so I can try again - it never shows a vote that wasn't recorded",
        "I can cast my vote with the keyboard alone, and a screen reader announces that my vote was recorded"
      ],
      "parent": "XC-16",
      "dependsOn": [
        "XC-22"
      ],
      "design": {
        "note": "docs/designs/XC-16/design.md",
        "screens": [
          {
            "title": "A poll before you vote",
            "html": "docs/designs/XC-16/poll-unvoted.html"
          },
          {
            "title": "A poll after you vote",
            "html": "docs/designs/XC-16/poll-voted.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-2-stories.md#story-22-vote-in-a-poll",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-24",
      "type": "Story",
      "title": "See the results as bars",
      "description": "As a signed-in user who has voted, I want to see each option's share as a bar with a percentage, so that I can read the answer at a glance instead of counting replies.\n\nCovers: R7\n\nSource: docs/stories/x-clone-polls-epic-2-stories.md#story-23-see-the-results-as-bars",
      "acceptanceCriteria": [
        "Once I have voted, every option shows a bar sized to its share and its percentage",
        "The percentages shown cover every option and add up to 100%",
        "A poll where every vote is on one option shows that option at 100% and the rest at 0%, with their bars empty",
        "A poll with no votes yet shows every option at 0% with empty bars, and no error",
        "A screen reader reads each option together with its share as text, not only as a bar"
      ],
      "parent": "XC-16",
      "dependsOn": [
        "XC-23"
      ],
      "design": {
        "note": "docs/designs/XC-16/design.md",
        "screens": [
          {
            "title": "A poll after you vote",
            "html": "docs/designs/XC-16/poll-voted.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-2-stories.md#story-23-see-the-results-as-bars",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-25",
      "type": "Story",
      "title": "See a closed poll's result",
      "description": "As a signed-in user, I want a poll that has closed to show its result whether or not I voted, so that I can see how it ended without having taken part.\n\nCovers: R8\n\nSource: docs/stories/x-clone-polls-epic-2-stories.md#story-24-see-a-closed-polls-result",
      "acceptanceCriteria": [
        "Once a poll's closing time has passed, the card says the poll has closed and shows the results - including to me when I never voted in it",
        "A closed poll's options cannot be tapped",
        "A poll open on my screen when its closing time passes switches to its closed state without me reloading or scrolling",
        "If I tap an option at the very moment the poll closes, I'm told the poll has closed rather than shown an error, and no vote of mine is recorded",
        "A screen reader announces that the poll is closed as well as the results"
      ],
      "parent": "XC-16",
      "dependsOn": [
        "XC-24"
      ],
      "design": {
        "note": "docs/designs/XC-16/design.md",
        "screens": [
          {
            "title": "A closed poll",
            "html": "docs/designs/XC-16/poll-closed.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-2-stories.md#story-24-see-a-closed-polls-result",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-26",
      "type": "Story",
      "title": "Vote without being named",
      "description": "As a signed-in user, I want my vote to stay anonymous, so that I can answer honestly without anyone knowing what I picked.\n\nCovers: R10\n\nSource: docs/stories/x-clone-polls-epic-2-stories.md#story-25-vote-without-being-named",
      "acceptanceCriteria": [
        "No part of a poll card names, lists or links to anyone who voted, before or after voting",
        "The poll's author sees exactly the same card as everyone else, with no extra detail about who voted",
        "A closed poll shows no voter names either",
        "A screen reader finds no voter names in the card's text or in any label"
      ],
      "parent": "XC-16",
      "dependsOn": [
        "XC-23"
      ],
      "design": {
        "note": "docs/designs/XC-16/design.md",
        "screens": [
          {
            "title": "A poll after you vote",
            "html": "docs/designs/XC-16/poll-voted.html"
          },
          {
            "title": "A closed poll",
            "html": "docs/designs/XC-16/poll-closed.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-2-stories.md#story-25-vote-without-being-named",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-27",
      "type": "Story",
      "title": "Watch a poll's results move as others vote",
      "description": "As a signed-in user looking at a poll, I want its bars and percentages to move as other people vote, so that the answer feels like something happening now rather than a number frozen when the page loaded.\n\nCovers: R9\n\nSource: docs/stories/x-clone-polls-epic-3-stories.md#story-31-watch-a-polls-results-move-as-others-vote",
      "acceptanceCriteria": [
        "A vote cast by someone else changes the bars and percentages of an open poll I'm looking at, without me reloading the page or scrolling",
        "The totals I end up seeing are the server's, even when they disagree with what was on screen a moment before",
        "A poll that has closed stops changing, and its final result stays put",
        "When the connection drops, the card keeps showing the last totals it had and carries on updating once the connection is back, instead of showing an error or emptying the bars",
        "A screen reader is not interrupted by results that move while I'm reading the card"
      ],
      "parent": "XC-17",
      "dependsOn": [
        "XC-24"
      ],
      "design": {
        "note": "docs/designs/XC-17/design.md",
        "screens": [
          {
            "title": "Live results",
            "html": "docs/designs/XC-17/poll-live.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-3-stories.md#story-31-watch-a-polls-results-move-as-others-vote",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-28",
      "type": "Story",
      "title": "Keep my own vote while live results arrive",
      "description": "As a signed-in user who has just voted, I want my own choice to stay correct while other people's votes come in, so that I never see my vote disappear or land on the wrong option.\n\nCovers: R9\n\nSource: docs/stories/x-clone-polls-epic-3-stories.md#story-32-keep-my-own-vote-while-live-results-arrive",
      "acceptanceCriteria": [
        "After I vote, the option I chose stays marked as mine through every later update to the totals",
        "My own vote is counted in the totals I see, and counted only once however many updates arrive",
        "Results never move backwards: an update that is older than what I'm already seeing is ignored",
        "If my vote is rejected after I tapped - because I had already voted, or the poll had just closed - the card settles on the server's answer and tells me what happened, rather than leaving my tap showing as a vote"
      ],
      "parent": "XC-17",
      "dependsOn": [
        "XC-27"
      ],
      "design": {
        "note": "docs/designs/XC-17/design.md",
        "screens": [
          {
            "title": "Live results",
            "html": "docs/designs/XC-17/poll-live.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-3-stories.md#story-32-keep-my-own-vote-while-live-results-arrive",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-29",
      "type": "Story",
      "title": "Read a poll in light and in dark",
      "description": "As a signed-in user who uses dark mode, I want the poll card to look as deliberate as the rest of the app in whichever theme I'm in, so that polls don't stand out as an afterthought in my timeline.\n\nCovers: R12\n\nSource: docs/stories/x-clone-polls-epic-4-stories.md#story-41-read-a-poll-in-light-and-in-dark",
      "acceptanceCriteria": [
        "The poll card - options, bars, percentages, time remaining and closed state - is legible in light mode and in dark mode",
        "A bar's fill is distinguishable from the bar's background and from the card behind it in both themes",
        "Switching theme while a poll is on screen redraws it correctly, with no leftover colours from the other theme",
        "An option at 0% and an option at 100% are both still recognisable as bars in both themes",
        "The card uses only the app's existing design kit, so it changes with the theme the same way every other tweet does"
      ],
      "parent": "XC-18",
      "design": {
        "note": "docs/designs/XC-18/design.md",
        "screens": [
          {
            "title": "The poll card in every theme",
            "html": "docs/designs/XC-18/poll-themes.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-4-stories.md#story-41-read-a-poll-in-light-and-in-dark",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-30",
      "type": "Story",
      "title": "Use a poll with a keyboard and a screen reader",
      "description": "As a signed-in user who doesn't use a mouse, I want to read and answer a poll with the keyboard and hear it described properly, so that I can take part in polls like everyone else.\n\nCovers: R13\n\nSource: docs/stories/x-clone-polls-epic-4-stories.md#story-42-use-a-poll-with-a-keyboard-and-a-screen-reader",
      "acceptanceCriteria": [
        "I can reach every option, vote and move past the poll using the keyboard alone, with the focused option always visible",
        "A screen reader announces the poll's options, whether I have voted, whether it is open or closed, and each option's share",
        "Results are available as text, not only as the width of a bar",
        "A poll whose results are updating live does not interrupt or repeat itself while I'm reading the card"
      ],
      "parent": "XC-18",
      "dependsOn": [
        "XC-23"
      ],
      "design": {
        "note": "docs/designs/XC-18/design.md",
        "screens": [
          {
            "title": "Keyboard and screen reader",
            "html": "docs/designs/XC-18/poll-keyboard.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-4-stories.md#story-42-use-a-poll-with-a-keyboard-and-a-screen-reader",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    },
    {
      "key": "XC-31",
      "type": "Story",
      "title": "Answer a poll on my phone",
      "description": "As a signed-in user reading on my phone browser, I want the poll card to fit the screen, so that I can read the options and tap one without zooming or mis-tapping.\n\nCovers: R14\n\nSource: docs/stories/x-clone-polls-epic-4-stories.md#story-43-answer-a-poll-on-my-phone",
      "acceptanceCriteria": [
        "A poll with four options is fully readable at phone width inside the timeline card, with no sideways scrolling",
        "Every option is big enough to tap accurately, and tapping one never hits the option next to it",
        "An option long enough to wrap onto more than one line still shows in full and keeps its bar and percentage aligned with it",
        "The results, the time remaining and the closed state are all readable at phone width, not cut off"
      ],
      "parent": "XC-18",
      "dependsOn": [
        "XC-22"
      ],
      "design": {
        "note": "docs/designs/XC-18/design.md",
        "screens": [
          {
            "title": "A poll at phone width",
            "html": "docs/designs/XC-18/poll-phone.html"
          }
        ]
      },
      "status": "Ready for Approval",
      "source": "docs/stories/x-clone-polls-epic-4-stories.md#story-43-answer-a-poll-on-my-phone",
      "created": "2026-12-18T08:25",
      "updated": "2026-12-18T08:25",
      "updates": 0
    }
  ]
};
