const toolFilters = document.querySelectorAll("[data-filter]");
const toolCards = document.querySelectorAll(".tool-card");
const pathSteps = document.querySelectorAll(".path-step");
const pathDetail = document.getElementById("pathDetail");
const focusToggle = document.getElementById("focusToggle");
const checklist = document.getElementById("checklist");
const progressText = document.getElementById("progressText");

const pathContent = {
  1: {
    title: "阶段 01：环境准备",
    text: "先把软件安装和账号配置做扎实，这是后续一切练习的前提。别急着追求复杂案例，先保证工具能稳定运行。"
  },
  2: {
    title: "阶段 02：工具熟悉",
    text: "针对秒哒、Trae、Cursor、Codex 分别跑一个最小案例，重点不是结果有多复杂，而是搞清楚输入、修改和调试的节奏差异。"
  },
  3: {
    title: "阶段 03：案例实战",
    text: "用天气查询、英语学习、作文批改这类应用训练需求拆解能力，并逐步形成稳定的提示模板与页面结构思维。"
  },
  4: {
    title: "阶段 04：能力沉淀",
    text: "把成功案例中的提示、目录结构、参考资料和脚本抽成 Skill。到这一步，Vibe Coding 才真正从体验变成方法。"
  }
};

toolFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    toolFilters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    toolCards.forEach((card) => {
      const matched = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !matched);
    });
  });
});

pathSteps.forEach((step) => {
  step.addEventListener("click", () => {
    const selected = step.dataset.step;
    const content = pathContent[selected];

    pathSteps.forEach((item) => item.classList.remove("is-active"));
    step.classList.add("is-active");
    pathDetail.innerHTML = `<h3>${content.title}</h3><p>${content.text}</p>`;
  });
});

focusToggle.addEventListener("click", () => {
  document.body.classList.toggle("focus-mode");
});

checklist.addEventListener("change", () => {
  const total = checklist.querySelectorAll('input[type="checkbox"]').length;
  const completed = checklist.querySelectorAll('input[type="checkbox"]:checked').length;
  progressText.textContent = `当前完成 ${completed} / ${total}`;
});