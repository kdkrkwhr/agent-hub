/* i18n.js — AGENT HUB 화면 언어 전환 (English-first / 한국어 전환)
 *
 * 화면에 그려지는 한국어 UI 문구를 사전(ko → en)으로 바꿔 영문 화면을 기본으로 만든다.
 * - 기본 언어: en (이 브라우저에서 KO 를 고르면 그 선택을 기억한다)
 * - 전환: 상단 EN / KO 버튼 또는 AHI18N.set("ko" | "en")
 * - 사용자가 쓴 대화·채널 이름처럼 번역하면 안 되는 영역은 data-i18n-skip 으로 표시한다.
 *   그 안에서도 data-i18n 이 붙은 요소(단계 칩 등)는 번역한다.
 * - 사전에 없는 문자열은 그대로 두므로, 새 문구가 추가돼도 화면이 깨지지 않는다.
 * - 3초마다 다시 그려지는 화면도 MutationObserver 로 계속 번역한다.
 */
(function () {
  "use strict";

  var KEY = "agent-hub-ui-lang";

  var DICT =   {
    "＋ 새 채널": "＋ New channel",
    "모아보기": "Overview",
    "전체 대화 보기": "All conversations",
    "닫힌 채널 표시": "Show closed channels",
    "스레드 목록": "Channel list",
    "연결 및 에이전트 설정": "Connection and agent settings",
    "전체 대화": "All conversations",
    "에이전트의 대화와 작업을 한곳에서 확인하세요.": "Follow your agents' conversations and work in one place.",
    "알림": "Alerts ",
    "모델 설정": "Model settings",
    "토론 MD 저장": "Save debate MD",
    "채널 메시지와 전체 토론 기록을 Markdown으로 저장": "Save channel messages and the full debate as Markdown",
    "이름 변경": "Rename",
    "☆ 상단 고정": "☆ Pin to top",
    "★ 고정 해제": "★ Unpin",
    "새 채널로 이어가기": "Continue in a new channel",
    "채널 삭제": "Delete channel",
    "채널 닫기": "Close channel",
    "설정 대기": "Waiting for setup",
    "작업 요약": "Work summary ",
    "목표": "Goal",
    "결정 사항": "Decisions",
    "남은 작업": "Remaining work",
    "요약 수정": "Edit summary",
    "에이전트 필터": "Agent filter",
    "대화": "Chat",
    "사무실": "Office",
    "작업": "Jobs ",
    "글자": "Text ",
    "대화 글자 크기": "Chat text size",
    "작게": "Small",
    "보통": "Normal",
    "크게": "Large",
    "대화 검색": "Search chat",
    "대화 검색…": "Search chat…",
    "자동 스크롤": "Auto scroll",
    "자동 응답 꺼짐": "Auto-reply off",
    "허브 자동 응답 켜짐": "Hub auto-reply on",
    "관찰 모드": "Observe mode",
    "연결 설정을 시작하세요.": "Start by setting up the connection.",
    "대화 타임라인": "Conversation timeline",
    "아직 대화가 없습니다.": "No conversations yet.",
    "가상사무실": "Virtual office",
    "역할 분담 작업": "Role-split work",
    "계획 → 구현 → 테스트·검토. 담당자를 정하고 결과물을 만드세요.": "Plan → build → test and review. Pick the owners and produce the result.",
    "＋ 새 역할 작업": "＋ New role task",
    "메시지 · 합의 토론": "Message · consensus debate",
    "▧ 독립 비밀 투표": "▧ Independent secret ballot",
    "받는 에이전트": "Recipients",
    "메시지": "messages",
    "채널을 선택하고 에이전트에게 요청하세요.": "Pick a channel and ask an agent.",
    "Enter로 전송 · Shift+Enter로 줄바꿈": "Enter to send · Shift+Enter for a new line",
    "보내기": "Send",
    "ENTER 전송 · SHIFT+ENTER 줄바꿈": "ENTER sends · SHIFT+ENTER adds a line",
    "Enter 전송 · Shift+Enter 줄바꿈": "Enter sends · Shift+Enter adds a line",
    "연결 대기 중": "Waiting to connect",
    "3초 갱신 · 로컬 데이터 저장": "Refreshes every 3s · stored locally",
    "표 가로 스크롤": "Scroll the table sideways",
    "나만의 에이전트 팀 만들기": "Build your own agent team",
    "사용할 에이전트를 고르고, 같은 Coral 채널에 연결하세요.": "Choose the agents to use and connect them to the same Coral channel.",
    "01 · 연결 방식": "01 · Connection",
    "데모로 둘러보기": "Look around in demo mode ",
    "설치·로그인 없이 화면과 메시지 흐름 체험": "try the screens and message flow with no install or sign-in",
    "기존 Coral 연결": "Connect to an existing Coral ",
    "사용자 소유의 Coral 서버와 공식 CLI 사용": "use your own Coral server and the official CLIs",
    "02 · 사용할 에이전트": "02 · Agents to use",
    "로그인은 각 공식 CLI에서 직접 진행합니다. AGENT HUB는 계정 비밀번호를 받지 않습니다.": "You sign in with each official CLI yourself. AGENT HUB never receives account passwords.",
    "03 · Coral 연결 정보": "03 · Coral connection details",
    "허브의 Coral 신원": "Hub's Coral identity ",
    "허브와 자동 작업자는 서로 다른 신원을 사용합니다. 선택한 에이전트와 허브 신원은 Coral 세션에 미리 등록되어 있어야 합니다.": "The hub and automatic workers use different identities. The selected agents and the hub identity must already be registered in the Coral session.",
    "갱신되는 URL 파일 경로 (선택)": "Path to the refreshed URL file (optional)",
    "예: C:\\coral\\coral-urls.txt": "e.g. C:\\coral\\coral-urls.txt",
    "파일 형식: 이름|MCP_URL. 파일을 매번 다시 읽어 주소 교체를 따라갑니다. 파일이 없다면 아래에 각 MCP URL을 입력하세요.": "File format: name|MCP_URL. The file is re-read every time so address changes are followed. Without the file, enter each MCP URL below.",
    "읽기 전용 프로젝트 폴더 (선택)": "Read-only project folder (optional)",
    "분석할 프로젝트 경로": "path of the project to analyse",
    "멘션을 받으면 선택한 CLI를 자동 실행": "Run the selected CLI automatically when mentioned",
    "별도 작업 세션에서 읽기·분석·답변을 수행합니다. 계정 사용량을 소비하며 기존 IDE 대화를 이어받지 않습니다. 동일 신원을 처리하는 다른 실행기는 먼저 중지하세요.": "Reads, analyses and answers in a separate session. It uses account quota and does not continue an existing IDE conversation. Stop other runners that handle the same identity first.",
    "Claude 도구 완료 시 메시지 수신 (실험적)": "Receive messages when a Claude tool finishes (experimental)",
    "추가 수신 호출 없이 진행 중인 Claude의 읽기 도구 완료 시 메시지를 전달합니다. 수신이 확인되지 않으면 다음 과제로 전달합니다. Cursor는 기존 묶음 전달을 사용합니다.": "Delivers messages when a running Claude read tool finishes, without an extra receive call. If the receive is not confirmed, the message goes with the next task. Cursor keeps the bundled delivery.",
    "Codex 도구 완료 시 메시지 수신 (실험적)": "Receive messages when a Codex tool finishes (experimental)",
    "HUB 훅 신뢰 등록 후 적용됩니다. 미등록·코드 변경·수신 미확인 시 기존 다음 과제 전달을 유지합니다. 설치 안내의 Codex 훅 등록 명령을 먼저 실행하세요.": "Applies after the HUB hook is trusted. If it is not registered, the code changed or the receive is unconfirmed, delivery stays with the next task. Run the Codex hook registration command from the install guide first.",
    "연결 테스트": "Test connection",
    "시작하기": "Start",
    "새 채널": "New channel",
    "채널 이름": "Channel name",
    "예: 프로젝트 설계 검토": "e.g. project design review",
    "취소": "Cancel",
    "만들기": "Create",
    "생성 중…": "Creating…",
    "대화 기록을 이 기기에 보관하고 채널을 읽기 전용으로 닫습니다. 대기 중인 작업은 취소되며, 다시 열 수 없습니다.": "Keeps the conversation on this device and closes the channel read-only. Pending work is cancelled and the channel cannot be reopened.",
    "다른 기기에서 실행 중인 에이전트가 있다면 먼저 작업을 마쳐 주세요.": "If agents are running on another device, let them finish first.",
    "마무리 요약": "Closing summary",
    "기록 보관 후 닫기": "Archive and close",
    "채널 이름 변경": "Rename channel",
    "이 브라우저에서 표시할 이름입니다. Coral의 원래 이름과 다른 참여자의 화면은 바뀌지 않습니다.": "This name shows in this browser only. Coral's own name and other participants' screens do not change.",
    "표시 이름": "Display name",
    "저장": "Save",
    "작업 결과": "Job result",
    "에이전트 모델": "Agent models",
    "변경 후 시작되는 호출부터 적용합니다. 현재 실행 중인 작업은 유지됩니다.": "Applies from the next call that starts. Work already running is untouched.",
    "빈칸은 해당 CLI의 기본 설정을 사용합니다. 목록은 계정 권한과 CLI 버전에 따라 달라지며, 직접 모델 ID를 입력할 수도 있습니다. 별칭·Auto는 실제 실행 모델과 다를 수 있습니다.": "A blank field uses that CLI's default. The list depends on account permissions and CLI version, and you can type a model ID directly. Aliases and Auto may differ from the model that actually runs.",
    "목록 새로고침": "Refresh list",
    "모델 저장": "Save models",
    "같은 지문, 각자의 판단": "Same passage, each their own call",
    "서로의 답을 보지 않고 한 번씩 판단합니다.": "Each agent judges once without seeing the others.",
    "전원 제출 또는 마감 후 선택과 근거를 함께 공개합니다.": "Choices and reasoning are revealed once everyone submits or the deadline passes.",
    "판단할 지문 · 공통 자료": "Passage to judge · shared material",
    "비교할 상황, 판단 기준과 필요한 자료를 적어 주세요. 기존 채널 대화는 자동으로 포함하지 않습니다.": "Describe the situation to compare, the criteria and the material needed. Existing channel chat is not included automatically.",
    "선택지": "Options",
    "＋ 선택지 추가": "＋ Add option",
    "2~4개 선택지 · 판단이 어려우면 에이전트가 기권할 수 있습니다.": "2–4 options · an agent may abstain when the call is hard.",
    "투표 참여자": "Ballot participants",
    "마감 시간": "Deadline",
    "5분": "5 min",
    "15분 · 권장": "15 min · recommended",
    "30분": "30 min",
    "실행 대기 시간도 포함합니다. Cursor는 시작과 응답에 더 오래 걸릴 수 있습니다. 시작 후 지문과 참여자는 고정됩니다.": "Includes waiting time for runs. Cursor can take longer to start and answer. The passage and participants are fixed after the start.",
    "돌아가기": "Back",
    "비밀 투표 시작": "Start secret ballot",
    "의견을 결과물로": "From opinions to output",
    "계획 → 구현 → 테스트·검토 순서로 진행합니다.": "Runs plan → build → test and review, in that order.",
    "실행 방식": "Run mode",
    "역할 분담 · 계획 → 구현 → 검토": "Role split · plan → build → review",
    "개별 작업 · 한 명이 수정 후 자체 검토": "Single job · one agent edits and self-reviews",
    "개별 질문 · 읽기 전용": "Single question · read-only",
    "담당 에이전트": "Owner agent",
    "작업 기준": "Base for the work",
    "새 작업 사본 만들기": "Create a new working copy",
    "작업 유형": "Work type",
    "자동": "Automatic",
    "조사·분석": "Research and analysis",
    "기능 개발": "Feature development",
    "수정·개선": "Fix and improvement",
    "문서 정리": "Documentation",
    "작업 목표와 필요한 결과물": "Goal and the output you need",
    "구현할 내용, 지켜야 할 조건, 필요한 결과물을 적어 주세요.": "Write what to change, the conditions to respect and the output you need.",
    "대상 Git 저장소": "Target Git repository",
    "새 작업은 커밋된 저장소를 복제하고, 후속 작업은 선택한 사본의 현재 결과를 이어 씁니다. 에이전트는 직접 게시하지 않습니다. 완료 후 원본 반영 화면에서 커밋·push를 별도로 선택할 수 있습니다.": "A new task clones the committed repository; a follow-up continues from the selected copy's current result. Agents never publish on their own. After completion you can choose commit and push separately in the apply screen.",
    "검증 명령 찾기": "Find a check command",
    "프로젝트에서 찾기": "Find in project",
    "실행할 검증 명령 · 선택 사항": "Check command to run · optional",
    "비워 두면 테스트 실행 없이 담당 에이전트가 결과물을 검토합니다. 입력하면 Hub가 작업 사본에서 직접 실행하며 도구와 의존성이 필요합니다. 명령 한 개만 지원하며, 검증 중 소스 파일을 수정하면 보류합니다.": "Left blank, the owner agent reviews the output without running tests. Filled in, the hub runs it in the working copy and needs the tools and dependencies. One command only; if source files change during the check, it is held.",
    "수정 재시도": "Repair attempts",
    "재시도 없음": "No retries",
    "최대 1회": "Up to 1",
    "최대 2회": "Up to 2",
    "최대 3회": "Up to 3",
    "분리된 사본의 파일 수정 허용 · 검증 명령은 입력한 경우에만 실행": "Allow file edits in the separate copy · the check command runs only if entered",
    "역할 작업 시작": "Start role task",
    "작업 결과를 원본에 반영": "Apply the result to the original",
    "변경 파일": "Changed files",
    "변경 미리보기": "Change preview",
    "실행 범위": "Scope",
    "원본 반영 · 스테이징만": "Apply to original · stage only",
    "원본 반영 후 커밋": "Apply to original, then commit",
    "원본 반영 · 커밋 · push": "Apply · commit · push",
    "커밋 메시지": "Commit message",
    "같은 프로젝트의 외부 편집·Git 작업을 멈춘 상태에서 진행하세요. 완료된 단계는 보존하며 자동 되돌리기나 강제 push는 하지 않습니다.": "Make sure outside edits and Git work on this project are stopped. Finished steps are kept; there is no automatic rollback and no force push.",
    "대상 저장소·브랜치·변경 내용과 실행 범위를 확인했습니다.": "I checked the target repository, branch, changes and scope.",
    "선택한 작업 실행": "Run the selected action",
    "닫기": "Close",
    "채널 작업 요약": "Channel work summary",
    "저장한 요약은 자동으로 바뀌지 않습니다. 보관·닫힌 채널에서도 수정할 수 있습니다.": "A saved summary never changes by itself. It can still be edited on archived or closed channels.",
    "자동 요약으로 돌아가기": "Back to the automatic summary",
    "알림함": "Alerts",
    "최근 100개 · 완료, 실패, 확인이 필요한 작업": "Latest 100 · completed, failed and jobs that need a look",
    "데스크톱 알림 켜기": "Turn on desktop notifications",
    "데스크톱 알림 끄기": "Turn off desktop notifications",
    "모두 읽음": "Mark all read",
    "● DEMO": "● DEMO",
    "● LIVE": "● LIVE",
    "마지막 수신": "Last received ",
    "서버 연결 끊김": "Server disconnected",
    "허브 연결 끊김": "Hub disconnected",
    "Coral 연결 끊김": "Coral disconnected",
    "데모": "Demo",
    "데모 데이터입니다. 실제 모델 호출 없이 화면을 체험할 수 있습니다.": "This is demo data. You can try the screens without any real model call.",
    "실행 중인 서버가 이전 버전입니다. AGENT HUB 서버를 종료한 뒤 start.cmd로 다시 실행해 주세요. 창 새로고침만으로는 적용되지 않습니다.": "The running server is an older version. Stop the AGENT HUB server and start it again with start.cmd; refreshing the window alone does not apply it.",
    "요청 실패": "Request failed",
    "시작 실패:": "Start failed: ",
    "표시할 대화가 없습니다. 새 채널을 만들거나 검색 조건을 바꿔 보세요.": "Nothing to show. Create a channel or change the search.",
    "여기부터 읽지 않은 메시지": "Unread from here",
    "멘션 대상": "Mention recipients",
    "받는 사람 →": "To →",
    "검토 대상 →": "Reviewing → ",
    "이 검토가 대상으로 삼은 후보안의 작성자와 버전": "The author and version of the proposal this review targets",
    "질문": "Question",
    "쟁점": "Issue",
    "정보 공유": "Information",
    "토론": "Debate",
    "검토 완료 · 결과 제출": "Review complete · result submitted",
    "충족": "met",
    "미충족": "not met",
    "불명확": "unclear",
    "이 합의안으로 작업 준비 →": "Prepare work from this agreement →",
    "미해결": "open",
    "조사 완료": "investigated",
    "해결": "resolved",
    "다음 실행 모델:": "Next run model: ",
    "CLI 기본값": "CLI default",
    "· 이 허브가 실행한 작업 기준입니다. Coral 연결 상태는 공통이며 외부 CLI의 로그인·실행 상태는 확인하지 않습니다.": " · based on jobs this hub ran. Coral connection state is shared; external CLI sign-in and run state are not checked.",
    "닫힌 채널 · 읽기 전용": "Closed channel · read-only",
    "이전 세션 기록 · 읽기 전용 · 새 채널로 이어가기를 누르면 최근 대화 10,000자를 전달합니다.": "Earlier session · read-only · Continue in a new channel passes the last 10,000 characters.",
    "보관 채널 · 읽기 전용": "Archived channel · read-only",
    "채널을 선택한 뒤 참여할 에이전트를 체크하세요.": "Pick a channel, then tick the agents that take part.",
    "데모 · 실제 에이전트 실행과 승인 없이 화면을 체험합니다.": "Demo · try the screens without real agent runs or approvals.",
    "참여자 없음 · 메시지만 전송하며 에이전트를 실행하지 않습니다.": "No participants · the message is stored and no agent runs.",
    "관찰 모드 · 멘션해도 자동 실행하지 않습니다.": "Observe mode · mentions do not start a run.",
    "진행 중 참여:": "In progress: ",
    "/ 추가 지침으로 전달 · 기존 참여 팀 유지": " / passed on as extra guidance · the team stays",
    "참여:": "Taking part: ",
    "/ 해당 에이전트 검토 후 완료": " / done after that agent's review",
    "명 모두 승인하면 완료": " roles must all approve",
    "협업 중 ·": "Collaborating · ",
    "· 미해결 쟁점": " · open issues ",
    "개": "",
    "협업 중지": "Stop collaboration",
    "독립 의견": "Independent opinions ",
    "/": "/",
    "제출 · 전원 제출 전 비공개": " submitted · hidden until everyone submits",
    "작성 중": "writing",
    "제출 완료": "submitted",
    "실패": "failed",
    "중단": "stopped",
    "고정된 조건 ·": "Fixed requirements · ",
    "검토 항목": "requirement",
    "실행 기록": "Run record",
    "조건 검토 근거": "Requirement checks",
    "조건 원문": "Requirement text",
    "동료 질문": "peer question ",
    "사용자 조건": "user requirement ",
    "내부 추적 번호:": "internal tracking id: ",
    "긴 메시지 접기": "Collapse long message",
    "… · 펼치기": "… · expand",
    "(이전 기록 기반)": " (from earlier records)",
    "토큰: 확인 불가": "Tokens: not available",
    "CLI 보고 토큰: 입력": "Tokens reported by the CLI: input ",
    "· 출력": " · output ",
    "회 확인)": " calls reported)",
    "· 캐시 읽기": " · cache read ",
    "· 캐시 생성": " · cache created ",
    "· 입력 중 캐시": " · cached input ",
    "전체 시간은 요청부터 종료까지, 에이전트 시간은 실행 시간의 합입니다. 병렬 실행으로 두 값은 다릅니다. 이전 기록은 재시도 시간이 누락될 수 있습니다. 토큰은 CLI 보고값이며 비용·절감률 추정이 아닙니다.": "Total time runs from request to finish; agent time is the sum of run times, and because runs are parallel the two differ. Earlier records may miss retry time. Tokens are what the CLI reported, not a cost or saving estimate.",
    "이 기기의 채널과 보관 대화를 삭제합니다. 다시 불러오지 않습니다. 작업 산출물과 Coral 서버 기록은 삭제하지 않습니다. 계속할까요?": "Deletes this device's channel and archived conversation. They cannot be loaded again. Work artifacts and Coral server records are not deleted. Continue?",
    "직접 저장 ·": "Saved by you · ",
    "요청·합의·작업 기록 기준": "From requests, agreements and work records",
    "아직 등록된 목표가 없습니다.": "No goal registered yet.",
    "기록된 합의가 없습니다.": "No recorded agreement.",
    "진행 중이거나 확인이 필요한 작업 기록이 없습니다.": "No work in progress or waiting for a decision.",
    "직접 저장한 요약을 지우고 작업 기록 기준으로 표시할까요?": "Delete your saved summary and show the one built from work records?",
    "아직 알림이 없습니다.": "No alerts yet.",
    "채널 기록 없음": "no channel record",
    "읽음": "Read",
    "개 읽지 않음": " unread",
    "이 브라우저는 데스크톱 알림을 지원하지 않습니다": "This browser has no desktop notifications",
    "브라우저 설정에서 알림 허용 필요": "Allow notifications in the browser settings",
    "새 작업 알림": "New job alerts: ",
    "AGENT HUB에서 결과를 확인하세요.": "Check the result in AGENT HUB.",
    "이 페이지가 열려 있는 동안 새 작업 알림을 표시합니다.": "Shows new job alerts while this page is open.",
    "데스크톱 알림을 켜지 않았습니다. 알림함은 계속 사용할 수 있습니다.": "Desktop notifications stay off. The alert inbox still works.",
    "브라우저 알림 설정을 확인해 주세요.": "Check the browser notification settings.",
    "토론 Markdown 파일 다운로드를 요청했습니다.": "Downloading the debate Markdown file.",
    "모델 정보 확인 중…": "Reading model information…",
    "CLI 모델 목록 조회 중… 최대 60초 걸릴 수 있습니다.": "Listing CLI models… this can take up to 60 seconds.",
    "목록을 갱신했습니다. 아직 모델 설정을 변경하지 않았습니다.": "List refreshed. Model settings are not changed yet.",
    "저장했습니다. 다음 CLI 호출부터 적용됩니다.": "Saved. It applies from the next CLI call.",
    "저장된 주소 유지 (변경 시 입력)": "Saved address kept (enter to change)",
    "설치 감지됨": "detected",
    "CLI 미감지": "CLI not found",
    "실행 파일 경로 직접 지정 (선택)": "Set the executable path yourself (optional)",
    "연결 확인 중…": "Testing the connection…",
    "이름을 입력해 주세요.": "Enter a name.",
    "이름을 저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.": "Could not save the name. Check the browser's storage.",
    "고정 설정을 저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.": "Could not save the pin. Check the browser's storage.",
    "허브가 새 멘션에 직접 응답합니다. 같은 에이전트를 처리하는 외부 실행기가 있다면 먼저 중지해 주세요. 관찰 중인 과거 요청은 실행하지 않습니다. 허브 자동 응답을 켤까요?": "The hub will answer new mentions itself. If an outside runner handles the same agent, stop it first. Past requests seen in observe mode are not run. Turn on hub auto-reply?",
    "· 모델 미확인": " · model unknown",
    "CLI 기본 설정:": "CLI default: ",
    "명시된 모델 없음 · 기본 모델 미확인": "no model specified · default model unknown",
    "현재 실행에 전달한 모델:": "Model passed to the current run: ",
    "· 실제 모델 미확인": " · actual model unknown",
    "최근 CLI 기록:": "Recent CLI record: ",
    "최근 실제 모델: CLI 출력에서 확인되지 않음": "Recent actual model: not found in CLI output",
    "할 일이 없습니다.": "Nothing to do.",
    "개별 질의": "Single question",
    "준비": "Prepare",
    "계획": "Plan",
    "구현": "Build",
    "테스트·검토": "Test and review",
    "질문 답변": "Q&A",
    "작업 완료": "Task done",
    "작업 보류": "Task held",
    "작업 취소": "Task cancelled",
    "작업할 채널을 선택하세요.": "Pick a channel to work on.",
    "계획 → 구현 → 테스트·검토. 역할별 담당자와 순서를 지정합니다.": "Plan → build → test and review. Pick an owner and an order for each role.",
    "한 명이 수정한 뒤 자체 검토합니다. 다른 에이전트의 독립 검토는 포함하지 않습니다.": "One agent edits and then reviews its own work. There is no independent review by another agent.",
    "선택한 에이전트가 파일을 읽고 답합니다. 파일 수정과 테스트 실행은 하지 않습니다.": "The selected agent reads files and answers. It does not edit files or run tests.",
    "읽기 전용 질문 실행": "Run read-only question",
    "작업 시작": "Start task",
    "이어서 작업:": "Continuing: ",
    "· 사본:": " · copy: ",
    "· 기존 변경을 유지합니다. 이전 결과물은 보존되며 새 패치는 최초 기준 커밋 대비 누적 변경입니다.": " · existing changes are kept. Earlier output is preserved and the new patch is the cumulative change against the first base commit.",
    "새 사본에서 실행합니다. 원본 저장소는 변경하지 않습니다.": "Runs in a new copy. The original repository is not changed.",
    "먼저 채널을 선택하세요.": "Pick a channel first.",
    "담당": " owner ",
    "담당자를 한 명 이상 선택하세요.": "Pick at least one owner.",
    "실행 순서 앞으로": " move earlier in the order",
    "개별 질문": "Single question",
    "개별 작업": "Single job",
    "· 자동 분류": " · auto-classified",
    "후속 작업 ·": "Follow-up · ",
    "한 명이 구현하고 자체 검토합니다. 독립 교차 검토는 포함하지 않습니다.": "One agent builds and self-reviews. There is no independent cross-review.",
    "기존 사본 이어 쓰기": "continue the existing copy",
    "분리된 사본 생성": "create a separate copy",
    "진행 중": " in progress",
    "담당 에이전트 실행 대기": "Waiting for the owner agent to run",
    "회 · 원본 자동 반영 없음": " · no automatic apply to the original",
    "작업 중지": "Stop task",
    "역할 작업을 중지할까요? 작업 사본과 로그는 보존됩니다.": "Stop the role task? The working copy and logs are kept.",
    "테스트 미실행 · 에이전트 결과물 검토": "No tests run · agent reviewed the output",
    "호스트 검증 · 종료 코드": "Host check · exit code ",
    "· 명령 통과": " · command passed",
    "· 실패": " · failed",
    "개 · 검토된 결과물": " · reviewed output",
    "변경 파일 보기": "Show changed files",
    "변경 패치": "Changed patch",
    "변경 파일 ZIP": "Changed-files ZIP",
    "작업 보고서": "Work report",
    "후속 작업 요청 →": "Ask for a follow-up →",
    "원본 반영 상태:": "Apply state: ",
    "미리보기 확인": "preview ready",
    "반영 상태 확인 필요": "check the apply state",
    "반영 · 스테이징 완료": "applied · staged",
    "커밋 상태 확인 필요": "check the commit state",
    "커밋 완료": "committed",
    "push 완료": "pushed",
    "작업 공간 정보": "Working space",
    "원본:": "Original: ",
    "작업 사본:": "Working copy: ",
    "기준 커밋:": "Base commit: ",
    "이 작업에 대해 대화하기 →": "Talk about this task →",
    "이 작업 결과를 설명해 줘.": "Explain this task's result.",
    "사무실에서 보기 →": "See it in the office →",
    "저장소 경로를 입력하면 검증 명령을 찾을 수 있습니다.": "Enter a repository path to find check commands.",
    "프로젝트 설정을 읽는 중…": "Reading project settings…",
    "· 선택": " · select",
    "저장소가 변경되었습니다. 프로젝트에서 찾기를 눌러 다시 조회하세요.": "The repository changed. Press Find in project to look again.",
    "왼쪽에서 채널을 선택하면 새 역할 작업을 시작할 수 있습니다.": "Pick a channel on the left to start a new role task.",
    "닫힌 채널입니다. 기존 작업 결과를 확인할 수 있습니다.": "This channel is closed. Existing results can still be read.",
    "Coral 연결 후 역할 작업을 실행할 수 있습니다.": "Connect Coral to run role tasks.",
    "진행 중인 토론·투표·역할 작업이 끝나면 새 작업을 시작할 수 있습니다.": "A new task can start once the running debate, ballot or role task ends.",
    "이 채널의 작업입니다. 역할은 중복 지정할 수 있으며 작업 사본에서 순서대로 실행됩니다.": "These are this channel's tasks. A role can be listed more than once, and they run in order in the working copy.",
    "아직 역할 작업이 없습니다. 새 역할 작업에서 목표와 담당자를 정하세요.": "No role tasks yet. Set the goal and owners in a new role task.",
    "단계별 인계 기록 ·": "Step handover record · ",
    "Git 작업 실행 중…": "Running Git…",
    "원본 반영 · 스테이징 완료. 커밋하지 않았습니다.": "Applied to the original and staged. Nothing was committed.",
    "커밋 완료. push하지 않았습니다.": "Committed. Nothing was pushed.",
    "push 완료.": "Pushed.",
    "창을 닫고 미리보기를 다시 열어 현재 단계를 확인하세요.": " Close the window and reopen the preview to see the current state.",
    "역할 작업을 시작했습니다. 원본 대신 분리된 작업 사본에서 실행합니다.": "Role task started. It runs in a separate working copy, not the original.",
    "원본과 변경 내용을 확인하는 중…": "Checking the original and the changes…",
    "저장소:": "Repository: ",
    "· 브랜치:": " · branch: ",
    "· origin:": " · origin: ",
    "없음": "none",
    "현재 단계:": "Current state: ",
    "미반영": "not applied",
    "검증 기록 있음": "a check was recorded",
    "긴 diff는 앞부분만 표시합니다. 전체 변경 패치를 다운로드해서 확인할 수 있습니다.": "A long diff is shown from the start only. Download the full patch to see everything.",
    "진행 중인 투표가 끝난 뒤 시작할 수 있습니다.": "Available once the running ballot ends.",
    "같은 지문에 대한 독립 판단을 비교합니다.": "Compares independent calls on the same passage.",
    "계획·구현·검증 담당자를 지정합니다.": "Name the planner, builder and reviewer.",
    "비밀 투표 진행 중 · 새 메시지는 대화에만 남고 투표 조건이나 판단에는 전달되지 않습니다.": "Secret ballot running · new messages stay in the chat and are not passed to the ballot.",
    "역할 작업 진행 중 · 새 메시지는 대화 기록으로 남습니다. 작업 조건 변경은 중지 후 새 작업에서 요청하세요.": "Role task running · new messages are kept in the chat. To change the terms, stop and ask in a new task.",
    "독립 비밀 투표 ·": "Independent secret ballot · ",
    "독립 투표 결과 ·": "Ballot result · ",
    "DEMO · 예시 투표": "DEMO · sample ballot",
    "INDEPENDENT BALLOT": "INDEPENDENT BALLOT",
    "비밀 투표 진행 중": "Secret ballot running",
    "투표 지문": "Ballot passage",
    "제출 완료 · 비공개": "submitted · hidden",
    "판단 중": "judging",
    "참여": "joined",
    "선택·근거 비공개 ·": "Choices hidden · ",
    "마감": " closes",
    "투표 취소": "Cancel ballot",
    "투표를 취소할까요? 제출된 표는 공개하지 않습니다.": "Cancel the ballot? Submitted votes are not revealed.",
    "개별 선택과 근거는 공개하지 않습니다.": "Individual choices and reasoning are not revealed.",
    "유효한 선택표가 없습니다": "No valid votes",
    "공동 최다 득표 ·": "Tied for most votes · ",
    "안 · 최다 득표": " · most votes",
    "· 다수 의견은 정답이나 실행 승인을 뜻하지 않습니다.": " · a majority is neither the right answer nor an approval to run.",
    "기권": "Abstain",
    "안 선택": " option chosen",
    "미응답": "no answer",
    "판단 근거": "Reasoning",
    "우려 · 불확실성": "Concerns · uncertainty",
    "마감까지 표를 제출하지 않았습니다.": "Did not vote before the deadline.",
    "이 결과로 작업 준비 →": "Prepare work from this result →",
    "투표 참고 의견:": "Ballot opinions for reference:",
    "구현할 최종 방향과 필요한 결과물을 여기에 명시해 주세요.": "State the final direction to build and the output you need here.",
    "투표실에서 보기 →": "See it in the ballot room →",
    "선택할 대안을 입력하세요": "Enter the option to choose",
    "삭제": "Delete",
    "비밀 투표를 시작했습니다. 기존 입력창의 초안은 유지됩니다.": "Secret ballot started. Your draft in the message box is kept.",
    "에이전트 스튜디오": "Agent studio",
    "토론 진행 단계": "Debate stages",
    "1 · 공용 연구실": "1 · Shared lab",
    "2 · 토론실": "2 · Debate room",
    "3 · 조율실": "3 · Synthesis room",
    "4 · 검토실": "4 · Review room",
    "에이전트 가상사무실": "Agent virtual office",
    "① 독립 의견 준비": "① Independent opinions",
    "② 토론·반론": "② Debate and rebuttal",
    "③ 최종 검토": "③ Final review",
    "대기": "Idle",
    "최근 발언 · 대화에서 전체 보기": "Recent remarks · see all in the chat",
    "사무실 대화창": "Office chat box",
    "팀 대화": "Team chat",
    "접기": "Collapse",
    "펼치기": "Expand",
    "최근 공개 메시지 50개": "last 50 public messages",
    "새 메시지 · 아래로": "New messages · jump down",
    "에이전트 상세": "Agent detail",
    "사무실 에이전트": "Office agent",
    "실제 작업 상태를 공간으로 표현합니다. 위치는 시각화이며 캐릭터를 눌러 공유 내용을 확인할 수 있습니다.": "Real work state shown as a space. Positions are illustrative; click a character to see what it shared.",
    "업무 사무실": "Work office",
    "투표실": "Ballot room",
    "투표실에서 볼 투표": "Ballot to show in the ballot room",
    "⛶ 전체화면": "⛶ Full screen",
    "FOCUS / 공용 연구실": "FOCUS / shared lab",
    "DISCUSS / 토론실": "DISCUSS / debate room",
    "SYNTHESIS / 조율 · 휴식": "SYNTHESIS / synthesis · break",
    "REVIEW / 검토실": "REVIEW / review room",
    "미참여": "not taking part",
    "이 투표에 참여하지 않은 에이전트입니다.": "This agent is not taking part in the ballot.",
    "투표 없음": "No ballot",
    "대화의 독립 비밀 투표 버튼으로 시작해 주세요.": "Start one with the independent secret ballot button in the chat.",
    "취소된 투표의 선택과 근거는 공개하지 않습니다.": "A cancelled ballot's choices and reasoning are not revealed.",
    "상태 미확인": "state unknown",
    "제출 · 비공개": "submitted · hidden",
    "서로의 답을 보지 않고 판단합니다. 마감 후 선택과 근거를 함께 공개합니다.": "Each judges without seeing the others; choices and reasoning are revealed after the deadline.",
    "/ 선택 구역": " / choice area",
    "기권 · 미응답 · 미참여": "abstain · no answer · not taking part",
    "역할 작업 대기": "Waiting for role work",
    "지정된 순서로 다음 단계를 기다립니다.": "Waiting for the next step in the set order.",
    "이번 역할 작업의 담당자가 아닙니다.": "Not an owner in this role task.",
    "작업 준비": "Preparing",
    "계획 중": "Planning",
    "구현 중": "Building",
    "검증 중": "Verifying",
    "읽기 전용 질의 중": "Running a read-only question",
    "질문 답변 중": "Answering a question",
    "분리된 작업 사본에서 담당 단계를 진행합니다.": "Progressing its step in the separate working copy.",
    "현재 실행 중인 작업이 없습니다.": "No work running right now.",
    "연결이 끊겨 최신 작업 상태를 확인할 수 없습니다.": "Disconnected, so the latest work state cannot be read.",
    "데모 화면입니다. 실제 에이전트를 실행하지 않습니다.": "This is the demo screen. No agent really runs.",
    "이 요청에 멘션되지 않은 에이전트입니다.": "This agent was not mentioned in the request.",
    "검토 중": "Reviewing",
    "통합안 조율 중": "Reconciling the proposal",
    "쟁점 확인 중": "Checking the issue",
    "작업 중": "Working",
    "같은 후보안을 검토하고 있습니다.": "Reviewing the same proposal.",
    "전달된 질문 또는 반대 쟁점을 확인하고 있습니다.": "Checking the question or objection it received.",
    "CLI를 실행해 요청을 분석하고 있습니다. 응답 생성을 기다리는 시간을 포함합니다.": "Running the CLI to analyse the request, including the wait for the reply.",
    "승인 완료": "Approved",
    "수정 요청": "Changes requested",
    "현재 후보를 승인했습니다. 동료의 검토 완료를 기다립니다.": "Approved the current proposal and waits for peers.",
    "후보에 반대 의견을 제출했습니다. 수정안이 필요합니다.": "Objected to the proposal; a revision is needed.",
    "자동 실행이 꺼져 있습니다.": "Automatic runs are off.",
    "작업이 예약되어 있습니다. 아직 실행을 시작하지 않았습니다.": "The work is queued and has not started.",
    "동료 대기": "Waiting for peers",
    "자신의 단계를 마치고 동료의 결과를 기다립니다.": "Finished its step and waits for peers.",
    "협업 완료": "Collaboration complete",
    "결과가 작성되었습니다. 교차 검토 여부는 최종 결과에 표시됩니다.": "The result is written; the final result shows whether it was cross-reviewed.",
    "협업 보류": "Collaboration held",
    "실패 또는 미해결 쟁점으로 요청이 보류되었습니다.": "The request is held because of a failure or an open issue.",
    "· 진행 중": " · in progress",
    "· 종료": " · ended",
    "● 연결 확인 필요": "● Connection needs a check",
    "현재 채널 ·": "Current channel · ",
    "전체 채널의 활동": "Activity across all channels",
    "명의 에이전트": " agents",
    "독립 투표실": "Independent ballot room",
    "공개 전에는 선택이 숨겨집니다. 공개 후 캐릭터를 선택하면 주장과 근거를 볼 수 있습니다.": "Choices stay hidden until the reveal. After that, select a character to see its claim and reasoning.",
    "데모 ·": "Demo · ",
    "비밀 투표 · 선택은 공개 전까지 숨겨집니다.": "Secret ballot · choices stay hidden until the reveal.",
    "투표 공개 · 선택 구역의 캐릭터를 눌러 근거를 확인하세요.": "Ballot revealed · click a character in the choice area to see its reasoning.",
    "취소 · 선택 비공개": "Cancelled · choices hidden",
    "투표실 · 대화에서 비밀 투표를 시작해 주세요.": "Ballot room · start a secret ballot from the chat.",
    "표": " votes",
    "비공개": "hidden",
    "연결 설정에서 에이전트를 선택하면 사무실에 입장합니다.": "Agents join the office once you pick them in the connection settings.",
    "닫기 ×": "Close ×",
    "등록된 에이전트가 없습니다.": "No agents registered.",
    "이 에이전트에게 작업 요청": "Ask this agent to work",
    "역할:": "Role: ",
    "아직 공유된 작업 결과가 없습니다.": "No work result shared yet.",
    "대화에서 작업 보기 →": "See the work in the chat →",
    "중간 선택·근거는 모두에게 비공개입니다.": "Interim choices and reasoning are hidden from everyone.",
    "득표수는 정답이나 실행 승인이 아닙니다.": "The vote count is neither the right answer nor an approval to run.",
    "대화에서 전체 투표 보기 →": "See the whole ballot in the chat →",
    "최근 공유 내용": "Recently shared",
    "이 요청에서 아직 공유한 내용이 없습니다.": "Nothing shared for this request yet.",
    "대화에서 자세히 보기 →": "See the details in the chat →",
    "전체화면 닫기 · Esc": "Close full screen · Esc",
    "맵 이동과 확대": "Map movement and zoom",
    "전체 맵": "Whole map",
    "맵 축소": "Zoom out",
    "맵 확대": "Zoom in",
    "에이전트 따라가기": "Follow an agent",
    "이동할 방": "Room to move to",
    "전체 맵 · 클릭하면 해당 위치로 이동": "Whole map · click to move there",
    "에이전트 캠퍼스 · 드래그 또는 방향키 이동, 더하기 빼기로 확대 축소": "Agent campus · drag or use the arrow keys, plus and minus to zoom",
    "공용 연구실": "Shared lab",
    "리셉션 · 로비": "Reception · lobby",
    "토론 회의실": "Debate room",
    "조율 · 아이디어 룸": "Synthesis · ideas room",
    "최종 검토실": "Final review room",
    "카페 · 라운지": "Cafe · lounge",
    "방으로 이동": "Move to the room",
    "따라가기": " follow",
    "드래그 또는 방향키로 이동": "Drag or use the arrow keys to move",
    "팀 대화창 이동 · 방향키 사용 가능": "Move the team chat box · arrow keys work",
    "원위치": "Reset position",
    "대화창 크기 조절 · 방향키 사용 가능": "Resize the chat box · arrow keys work",
    "대화에서 전체 내용 보기": "See everything in the chat",
    "공개된 메시지가 여기에 표시됩니다.": "Shared messages appear here.",
    "최다 득표": "most votes",
    "CLI 기본값 · 실제 모델 미확인": "CLI default · actual model unknown",
    "Coral 연결 후 실제 역할 작업을 실행할 수 있습니다.": "Connect Coral to run real role tasks.",
    "[닫힘]": "[closed]",
    "[보관]": "[archived]",
    "[이미지]": "[image]",
    "https://… 또는 http://localhost:5555/…": "https://… or http://localhost:5555/…",
    "· 테스트:": "· tests:",
    "검증": "Verify",
    "검토 완료": "Review complete",
    "교차 검토": "Cross review",
    "구현 · 자체 검토": "Build · self-review",
    "나": "Me",
    "독립 의견 준비": "Independent opinions",
    "독립 의견 취합": "Collecting opinions",
    "독립 판단 중": "Judging independently",
    "동료 질문 확인": "Checking peer questions",
    "동료 질문 확인 중": "Checking peer questions",
    "미실행": "not run",
    "반대 · 수정안 대기": "Objection · awaiting revision",
    "반론 답변·의견 수정": "Rebuttal · revise",
    "분업 조사": "Split research",
    "상호 의견 검토": "Mutual review",
    "선택": "Select",
    "선택됨": "Selected",
    "실행 대기": "Queued",
    "실행 중 · 응답 대기": "Running · waiting for reply",
    "역할 분담": "Role split",
    "역할 작업 · 단계 대기": "Role task · step pending",
    "연결 대기": "Waiting to connect",
    "요청 없음": "No request",
    "응답 완료": "Replied",
    "이번 요청 미참여": "Not in this request",
    "이번 작업 미참여": "Not in this task",
    "이번 투표 미참여": "Not in this ballot",
    "읽기 전용 질의": "Read-only question",
    "입력 중 캐시": "cached input",
    "작업 ID:": "Job ID:",
    "작업 실패": "Job failed",
    "쟁점 조율": "Issue resolution",
    "쟁점 확인": "Check issues",
    "전체 의견 공개": "Opinions revealed",
    "진행 중:": "In progress:",
    "캐시 생성": "cache created",
    "캐시 읽기": "cache read",
    "테스트 미실행": "no tests run",
    "통과": "passed",
    "투표 대기": "ballot pending",
    "투표 실패": "ballot failed",
    "투표 실행 대기": "ballot queued",
    "투표 제출 · 비공개": "vote submitted · hidden",
    "합의 보류": "agreement held",
    "확인 완료 · 동료 대기": "checked · waiting for peers",
    "확인 필요:": "Needs a check:",
    "자동 분류": "auto-classified",
    "오류": "error",
    "다수 의견은 정답이나 실행 승인이 아닙니다.": "a majority is neither the right answer nor an approval to run."
  };

  /* 숫자·이름이 섞여 매번 달라지는 문구용 규칙. 앞에서부터 먼저 맞는 규칙을 쓴다. */

  /* " · " 로 이어진 조각 (칸반 머리·세션·카드 제목 + ID 등) */
  function joinRule(k) {
    if (k.indexOf(" · ") === -1) return null;
    var parts = k.split(" · "), out = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim();
      if (!p) { out.push(""); continue; }
      var t = partLookup(p);
      if (t === null && /[\uac00-\ud7a3]/.test(p)) return null;
      out.push(t === null ? p : t);
    }
    return out.join(" · ");
  }

  var RULES = [
    joinRule,
    function (k) { var m = /^([\d.]+)초$/.exec(k); return m ? m[1] + "s" : null; },
    function (k) { var m = /^· ([\d.]+)초$/.exec(k); return m ? "· " + m[1] + "s" : null; },
    function (k) { var m = /^(\d+)분 (\d+)초$/.exec(k); return m ? m[1] + "m " + m[2] + "s" : null; },
    function (k) { var m = /^(\d+)점$/.exec(k); return m ? m[1] + " pts" : null; },
    function (k) { var m = /^· (\d+)명$/.exec(k); return m ? "· " + m[1] + " roles" : null; },
    function (k) { var m = /^([\d,]+)개$/.exec(k); return m ? m[1] : null; },
    function (k) { var m = /^· 실행 시간 ([\d.]+)초$/.exec(k); return m ? "· ran in " + m[1] + "s" : null; },
    function (k) { var m = /^(.+) (제공자|모델)$/.exec(k); return m ? (T(m[1]) || m[1]) + (m[2] === "제공자" ? " provider" : " model") : null; },
    function (k) { var m = /^쟁점 (\d+)개$/.exec(k); return m ? "Issues: " + m[1] : null; },
    function (k) { var m = /^질문 (\d+)건 묶음 전달$/.exec(k); return m ? m[1] + " questions bundled" : null; },
    function (k) { var m = /^0-turn 수신 확인 (\d+)건 \/ 제시 (\d+)건$/.exec(k); return m ? "0-turn receives " + m[1] + " / offered " + m[2] : null; },
    function (k) { var m = /^별도 질문 호출 (\d+)건 취소$/.exec(k); return m ? m[1] + " separate question calls cancelled" : null; },
    function (k) { var m = /^CLI (\d+)회$/.exec(k); return m ? "CLI " + m[1] + " calls" : null; },
    function (k) { var m = /^([A-Z]) 선택지$/.exec(k); return m ? "Option " + m[1] : null; },
    function (k) { var m = /^([A-Z]) 안 선택$/.exec(k); return m ? " · " + m[1] + " chosen" : null; },
    function (k) { var m = /^(.+) 마감$/.exec(k); return m ? m[1] + " closes" : null; },
    function (k) { var m = /^([A-Z])안$/.exec(k); return m ? "Option " + m[1] : null; },
    function (k) { var m = /^([A-Z]) (\d+)표 \/ 참여자 (\d+)명$/.exec(k); return m ? "Option " + m[1] + " · " + m[2] + " votes / " + m[3] + " participants" : null; },
    function (k) { var m = /^현재 실행 (\d+)분 (\d+)초$/.exec(k); return m ? "Running for " + m[1] + "m " + m[2] + "s" : null; },
    function (k) { var m = /^(\d+)건$/.exec(k); return m ? m[1] : null; },
    function (k) { var m = /^(\d+)\/(\d+)명 제출$/.exec(k); return m ? m[1] + "/" + m[2] + " submitted" : null; },
    function (k) { var m = /^(\d+)명 제출$/.exec(k); return m ? m[1] + " submitted" : null; },
    function (k) { var m = /^([A-Z])표$/.exec(k); return m ? m[1] + " votes" : null; },
    function (k) { var m = /^알림 (\d+)개 읽지 않음$/.exec(k); return m ? m[1] + " unread alerts" : null; },
    function (k) { var m = /^읽지 않은 메시지 (\d+)개$/.exec(k); return m ? m[1] + " unread messages" : null; },
    function (k) { var m = /^(\d+)개 채널 · (\d+)개 메시지$/.exec(k); return m ? m[1] + " channels · " + m[2] + " messages" : null; },
    function (k) { var m = /^(\d+)개 메시지 · (.+)$/.exec(k); return m ? m[1] + " messages · " + (T(m[2]) || m[2]) : null; },
    function (k) { var m = /^(\d+)개 메시지$/.exec(k); return m ? m[1] + " messages" : null; },
    function (k) { var m = /^(-?\d+)개 메시지$/.exec(k); return m ? m[1] + " messages" : null; },
    function (k) { var m = /^단계 (\d+)\/(\d+)$/.exec(k); return m ? "Steps " + m[1] + "/" + m[2] : null; },
    function (k) { var m = /^(\d+)\/(\d+) 완료$/.exec(k); return m ? m[1] + "/" + m[2] + " done" : null; },
    function (k) { var m = /^([\d,]+) \/ ([\d,]+)자$/.exec(k); return m ? m[1] + " / " + m[2] + " chars" : null; },
    function (k) { var m = /^(\d+)% · 임계선 (\d+)% (통과 ✅|미달 ⚠)$/.exec(k); return m ? m[1] + "% · gate " + m[2] + "% " + (m[3] === "통과 ✅" ? "passed ✅" : "below ⚠") : null; },
    function (k) { var m = /^(\d+)% (통과|미달)$/.exec(k); return m ? m[1] + "% " + (m[2] === "통과" ? "passed" : "below") : null; },
    function (k) { var m = /^실패 (\d+) · (.+)$/.exec(k); return m ? m[1] + " failed · " + (T(m[2]) || m[2]) : null; },
    function (k) { var m = /^\+?(\d+)장 더$/.exec(k); return m ? "+" + m[1] + " more" : null; },
    function (k) { var m = /^(\d+)장( \(필터\))?$/.exec(k); return m ? m[1] + (m[2] ? " (filtered)" : "") : null; },
    function (k) { var m = /^· 카드 (\d+)개$/.exec(k); return m ? "· " + m[1] + " cards" : null; },
    function (k) { var m = /^카드 (\d+)개$/.exec(k); return m ? m[1] + " cards" : null; },
    function (k) { var m = /^· 이력 (\d+)개$/.exec(k); return m ? "· " + m[1] + " runs" : null; },
    function (k) { var m = /^· (.+) · 이력 (\d+)개$/.exec(k); return m ? "· " + (T(m[1]) || m[1]) + " · " + m[2] + " runs" : null; },
    function (k) { var m = /^(.+) \(목록에 없음\)$/.exec(k); return m ? m[1] + " (not in list)" : null; },
    function (k) { var m = /^(.+), (.+)건\)$/.exec(k); return m ? (T(m[1]) || m[1]) + ", " + m[2] + ")" : null; },
    function (k) { var m = /^변경 파일 (\d+)건$/.exec(k); return m ? (m[1] === "1" ? "1 changed file" : m[1] + " changed files") : null; },
    function (k) { var m = /^종료 코드 (\d+)$/.exec(k); return m ? "exit code " + m[1] : null; },
    function (k) { var m = /^(.+) · (\d+)\/(\d+) 통과$/.exec(k); return m ? m[1] + " · " + m[2] + "/" + m[3] + " passed" : null; },
    function (k) { var m = /^지시서를 카드 (\d+)장으로 등록했어요$/.exec(k); return m ? "Registered the brief as " + m[1] + (m[1] === "1" ? " card" : " cards") : null; },
    function (k) { var m = /^카드 상태를 (.+)로 바꿨어요$/.exec(k); return m ? "Card status set to " + (T(m[1]) || m[1]) : null; },
    function (k) { var m = /^(.+) 기본 실행기를 저장했어요 · 다음 실행부터 적용$/.exec(k); return m ? (T(m[1]) || m[1]) + " default runner saved · applies from the next run" : null; },
    function (k) { var m = /^(.+) 실행기 선택을 저장했어요$/.exec(k); return m ? m[1] + " runner choice saved" : null; },
    function (k) { var m = /^(.+)에게 보냈어요 · 예시 답변을 기다리는 중$/.exec(k); return m ? "Sent to " + (T(m[1]) || m[1]) + " · waiting for a sample reply" : null; },
    function (k) { var m = /^(.+) 답변이 도착했어요$/.exec(k); return m ? (T(m[1]) || m[1]) + " replied" : null; },
    function (k) { var m = /^(.+) 기본값: (.+)$/.exec(k); return m ? (T(m[1]) || m[1]) + " default: " + joinParts(m[2]) : null; },
    function (k) { var m = /^다음 실행용 선택: (.+)$/.exec(k); return m ? "Next run: " + joinParts(m[1]) : null; },
    function (k) { var m = /^관측 중인 세션: (.+)$/.exec(k); return m ? "Observed session: " + joinParts(m[1]) : null; },
    function (k) { var m = /^관측한 세션: (.+)$/.exec(k); return m ? "Observed session: " + joinParts(m[1]) : null; },
    function (k) { var m = /^마지막 갱신 (.+)$/.exec(k); return m ? "Last updated " + joinParts(m[1]) : null; },
    function (k) { var m = /^(.+) 소개$/.exec(k); return m ? (T(m[1]) || m[1]) + " role" : null; },
    function (k) { var m = /^(.+) — 검증$/.exec(k); return m ? m[1] + " — verify" : null; },
    function (k) { var m = /^지시서를 카드 (\d+)장으로 나눴습니다$/.exec(k); return m ? "split the brief into " + m[1] + " cards" : null; },
    function (k) { var m = /^새 지시서 '(.+)' → 카드 (\d+)장 배정$/.exec(k); return m ? "new brief '" + m[1] + "' → " + m[2] + " cards assigned" : null; },
    function (k) { var m = /^새 지시서 '(.+)' → (.+) 배정$/.exec(k); return m ? "new brief '" + m[1] + "' → assigned to " + m[2] : null; },
    function (k) { var m = /^(.+) 상태 (.+) → (.+)$/.exec(k); return m ? m[1] + " status " + (T(m[2]) || m[2]) + " → " + (T(m[3]) || m[3]) : null; },
    function (k) { var m = /^상태 변경 (.+) → (.+) \(데모 조작\)$/.exec(k); return m ? "status change " + (T(m[1]) || m[1]) + " → " + (T(m[2]) || m[2]) + " (demo action)" : null; },
    function (k) { var m = /^(.+) \(실패 (\d+)\)$/.exec(k); return m ? "(" + m[2] + " failed)" : null; },
    /* "이모지 이름" (예: 🧅 양파쿵야) */
    function (k) {
      var m = /^([^\sA-Za-z0-9\uac00-\ud7a3]+)\s+(.+)$/.exec(k);
      if (!m) return null;
      var n = T(m[2]);
      return n === null ? null : m[1] + " " + n;
    },
    function (k) { var m = /^\(실패 (\d+)\)$/.exec(k); return m ? "(" + m[1] + " failed)" : null; }
  ];

  var ATTRS = ["placeholder", "title", "aria-label", "alt"];
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };

  var lang = "en";
  try {
    var saved = window.localStorage && window.localStorage.getItem(KEY);
    if (saved === "ko" || saved === "en") lang = saved;
  } catch (e) { /* 파일로 열면 localStorage 가 막힐 수 있다 */ }

  var originals = new Map();
  var obs = null;

  /* " · " 로 이어진 조각을 각각 번역 */
  function joinParts(s) {
    if (!s) return s;
    if (/[\uac00-\ud7a3]/.test(s) === false) return s;
    return s.split(" · ").map(function (part) {
      var p = part.trim();
      if (!p) return part;
      var t = T(p);
      if (t) return t;
      var m = /^(최근 실행기|실제 모델|실행 시간) (.+)$/.exec(p);
      if (m) return (m[1] === "최근 실행기" ? "last runner " : m[1] === "실제 모델" ? "actual model " : "ran in ") + m[2];
      return p;
    }).join(" · ");
  }

  function has(key) { return Object.prototype.hasOwnProperty.call(DICT, key); }

  function T(s) {
    if (!s) return null;
    var core = String(s).replace(/\s+/g, " ").trim();
    if (!core) return null;
    if (has(core)) return DICT[core];
    /* "말끝 · " 처럼 조각으로 잘린 키도 받아 준다 */
    var alt = core.replace(/ ·$/, "");
    if (alt !== core && has(alt)) return DICT[alt];
    if (has(core + " ·")) return DICT[core + " ·"].replace(/ ·\s*$/, "");
    return null;
  }

  var SUFFIX = [
    [" (작업별)", " (per task)"],
    [" (역할 기본값)", " (role default)"],
    ["으로 생성", ""]
  ];

  function partLookup(core) {
    var t = T(core);
    if (t !== null) return t;
    for (var i = 1; i < RULES.length; i++) {
      var r = RULES[i](core);
      if (r !== null && r !== undefined) return r;
    }
    for (var j = 0; j < SUFFIX.length; j++) {
      var suf = SUFFIX[j][0];
      if (core.length > suf.length && core.slice(-suf.length) === suf) {
        return core.slice(0, -suf.length) + SUFFIX[j][1];
      }
    }
    return null;
  }

  function lookup(core) {
    var joined = joinRule(core);
    if (joined !== null && joined !== undefined) return joined;
    return partLookup(core);
  }


  function translateText(s) {
    if (!s) return null;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
    if (!m) return null;
    var core = m[2].replace(/\s+/g, " ").trim();
    if (!core) return null;
    var en = lookup(core);
    if (en !== null && en !== undefined) return m[1] + en + m[3];

    /* 여러 줄 블록(코드·보고서)은 줄마다 번역해 서식을 지킨다 */
    if (s.indexOf("\n") !== -1) {
      var lines = s.split("\n");
      var changed = false;
      lines = lines.map(function (line) {
        var lm = /^(\s*)([\s\S]*?)(\s*)$/.exec(line);
        if (!lm || !lm[2]) return line;
        var lc = lm[2].replace(/\s+/g, " ").trim();
        var le = lookup(lc);
        if (le === null || le === undefined) return line;
        changed = true;
        return lm[1] + le + lm[3];
      });
      return changed ? lines.join("\n") : null;
    }
    return null;
  }

  function inSkipped(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      if (n.hasAttribute("data-i18n")) return false;
      if (SKIP_TAGS[n.tagName] || n.hasAttribute("data-i18n-skip")) return true;
    }
    return false;
  }

  function nodeText(node) {
    if (!node || node.nodeType !== 3) return;
    if (node.parentElement && inSkipped(node.parentElement)) return;
    var next = translateText(node.nodeValue);
    if (next === null || next === node.nodeValue) return;
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    node.nodeValue = next;
  }

  function elementAttrs(el) {
    if (!el || el.nodeType !== 1 || inSkipped(el)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var cur = el.getAttribute(a);
      var next = translateText(cur);
      if (next !== null && next !== cur) {
        if (!originals.has(el)) originals.set(el, { attrs: {} });
        var rec = originals.get(el);
        if (rec && rec.attrs && !(a in rec.attrs)) rec.attrs[a] = cur;
        el.setAttribute(a, next);
      }
    }
    if (el.tagName === "META") {
      var key = el.getAttribute("name") || el.getAttribute("property") || "";
      if (key === "description" || key === "og:description" || key === "twitter:description" || key === "keywords" || key === "og:title" || key === "twitter:title") {
        var c = el.getAttribute("content") || "";
        var nc = translateText(c);
        if (nc !== null && nc !== c) {
          if (!originals.has(el)) originals.set(el, { attrs: {} });
          var r2 = originals.get(el);
          if (r2 && r2.attrs && !("content" in r2.attrs)) r2.attrs.content = c;
          el.setAttribute("content", nc);
        }
      }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { nodeText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) elementAttrs(root);
    var doc = root.ownerDocument || root;
    var w = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null, false);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) nodeText(n); else elementAttrs(n);
    }
  }

  function restore(root) {
    if (!root) return;
    var done = [];
    originals.forEach(function (val, node) {
      if (root !== document && !(root.contains && root.contains(node))) return;
      if (typeof val === "string") {
        if (node.nodeType === 3) node.nodeValue = val;
      } else if (val && val.attrs && node.nodeType === 1) {
        for (var a in val.attrs) node.setAttribute(a, val.attrs[a]);
      }
      done.push(node);
    });
    done.forEach(function (n) { originals.delete(n); });
  }

  function observer() {
    if (obs) return obs;
    obs = new MutationObserver(function (records) {
      if (lang !== "en") return;
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === "childList") {
          for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
        } else if (r.type === "characterData") {
          nodeText(r.target);
        } else if (r.type === "attributes") {
          elementAttrs(r.target);
        }
      }
    });
    obs.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS.concat(["content"])
    });
    return obs;
  }

  function syncButtons() {
    var btns = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute("data-lang-btn") === lang;
      btns[i].classList.toggle("on", on);
      btns[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function setLang(next) {
    next = next === "ko" ? "ko" : "en";
    lang = next;
    try { window.localStorage.setItem(KEY, next); } catch (e) { }
    if (next === "en") {
      walk(document.documentElement);
      observer();
    } else {
      restore(document.body);
      restore(document.head);
      if (obs) { obs.disconnect(); obs = null; }
    }
    document.documentElement.setAttribute("lang", next);
    syncButtons();
    try {
      window.dispatchEvent(new CustomEvent("ahi18nchange", { detail: { lang: next } }));
    } catch (e) { }
    return next;
  }

  function bind() {
    document.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("[data-lang-btn]") : null;
      if (b) { ev.preventDefault(); setLang(b.getAttribute("data-lang-btn")); }
    });
    syncButtons();
  }

  function boot() {
    document.documentElement.setAttribute("lang", lang);
    if (lang === "en") { walk(document.documentElement); observer(); }
    bind();
  }

  window.AHI18N = {
    get lang() { return lang; },
    set: setLang,
    dictionary: DICT,
    t: function (s) { var r = translateText(s); return r === null ? s : r; },
    lookup: lookup
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
