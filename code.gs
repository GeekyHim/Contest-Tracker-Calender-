function syncContests() {
  const calendarName = "Competitive Programming";
  const calendars = CalendarApp.getCalendarsByName(calendarName);
  if (calendars.length === 0) return;
  const calendar = calendars[0];

  const now = new Date();
  const future = new Date();
  future.setMonth(future.getMonth() + 2);

  // ===============================
  // CODEFORCES API 
  // ===============================
  const cfResponse = UrlFetchApp.fetch("https://codeforces.com/api/contest.list");
  const cfData = JSON.parse(cfResponse.getContentText());

  if (cfData.status === "OK") {
    cfData.result.forEach(contest => {
      if (
        contest.phase === "BEFORE" &&
        (
          contest.name.includes("Div. 2") ||
          contest.name.includes("Div. 3") ||
          contest.name.includes("Div. 4")
        )
      ) {
        const start = new Date(contest.startTimeSeconds * 1000);
        const end = new Date(start.getTime() + contest.durationSeconds * 1000);

        if (start > now && start < future) {
          const existing = calendar.getEvents(start, end)
            .filter(ev => ev.getTitle() === contest.name);

          if (existing.length === 0) {
            calendar.createEvent(contest.name, start, end, {
              description: "Codeforces Contest",
              reminders: {
                useDefault: false,
                overrides: [{method: 'popup', minutes: 60}]
              }
            });
          }
        }
      }
    });
  }

  // ===============================
  // LEETCODE GRAPHQL API 
  // ===============================
  const lcResponse = UrlFetchApp.fetch("https://leetcode.com/graphql", {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({
      query: `
        {
          allContests {
            title
            startTime
            duration
          }
        }
      `
    })
  });

  const lcData = JSON.parse(lcResponse.getContentText());

  lcData.data.allContests.forEach(contest => {
    if (
      contest.title.includes("Weekly Contest") ||
      contest.title.includes("Biweekly Contest")
    ) {
      const start = new Date(contest.startTime * 1000);
      const end = new Date(start.getTime() + contest.duration * 1000);

      if (start > now && start < future) {
        const existing = calendar.getEvents(start, end)
          .filter(ev => ev.getTitle() === contest.title);

        if (existing.length === 0) {
          calendar.createEvent(contest.title, start, end, {
            description: "LeetCode Contest",
            reminders: {
              useDefault: false,
              overrides: [{method: 'popup', minutes: 60}]
            }
          });
        }
      }
    }
  });
}
