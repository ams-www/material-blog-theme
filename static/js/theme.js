document.documentElement.classList.add("js-enabled");

document.querySelectorAll("[data-history-back]").forEach((button) => {
  button.addEventListener("click", () => {
    const fallbackUrl = button.dataset.fallbackUrl || "/";
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.assign(fallbackUrl);
    }
  });
});

const progressBar = document.getElementById("reading-progress");

if (progressBar) {
  const updateProgress = () => {
    const totalHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    progressBar.value =
      totalHeight > 0 ? window.scrollY / totalHeight : 0;
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();
}
