
const pages = Array.from(document.querySelectorAll(".page"));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const indicator = document.getElementById("pageIndicator");

let currentPage = 0;

const labels = [
  "COVER",
  "LETTER I",
  "LETTER II",
  "LETTER III",
  "LETTER IV",
  "YOUR REPLY"
];

function showPage(index) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));

  pages.forEach((page, i) => {
    page.classList.toggle("active", i === currentPage);
  });

  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === pages.length - 1;

  indicator.textContent = labels[currentPage];
}

prevBtn.addEventListener("click", () => {
  showPage(currentPage - 1);
});

nextBtn.addEventListener("click", () => {
  showPage(currentPage + 1);
});

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(currentPage + 1);
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") showPage(currentPage + 1);
  if (event.key === "ArrowLeft") showPage(currentPage - 1);
});

showPage(0);

// SUPABASE CONNECTION
const SUPABASE_URL = "https://hyrwihqdvrycpvozlyjc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_8MvVKIWeFTqqCMqWjR6yag_Fv5XnTui";

const replyDB = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

// REPLY FORM
const replyForm = document.getElementById("replyForm");

if (replyForm) {
  replyForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const senderName = document.getElementById("senderName").value.trim();
    const message = document.getElementById("hisThoughts").value.trim();
    const status = document.getElementById("replyStatus");
    const sendButton = document.getElementById("sendReply");

    if (!senderName || !message) {
      status.textContent = "Please complete both fields.";
      return;
    }

    sendButton.disabled = true;
    sendButton.textContent = "SENDING...";

    const { error } = await replyDB
      .from("replies")
      .insert([
        {
          sender_name: senderName,
          message: message
        }
      ]);

    if (error) {
      status.textContent =
        "Your letter could not be sent. Please try again.";
      sendButton.disabled = false;
      sendButton.innerHTML = 'SEND MY REPLY <span>→</span>';
      return;
    }

    status.textContent = "Your words have safely found their way. Thank you.";
    replyForm.reset();
    sendButton.textContent = "SENT ✓";
  });
}
