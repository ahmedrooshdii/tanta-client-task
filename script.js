const stepsContainer = document.getElementById("stepsContainer");
    const addStepBtn = document.getElementById("addStepBtn");
    const searchInput = document.getElementById("search");

    let steps = [
      { id: 1, name: "Step Name", desc: "step 1 in workflow", role: "Draft" },
      { id: 2, name: "Step Name", desc: "step 2 in workflow", role: "Approver" },
    ];

    function renderSteps(filter = "") {
      stepsContainer.innerHTML = "";
      const filtered = steps.filter((s) =>
        s.name.toLowerCase().includes(filter.toLowerCase())
      );
      filtered.forEach((step, index) => {
        const card = document.createElement("div");
        card.className = "step-card";
        card.innerHTML = `
          <div class="step-info">
            <div class="step-number">${index + 1}</div>
            <div class="step-text">
              <h3>${step.name}</h3>
              <p>${step.desc}</p>
              <span class="role-tag">${step.role}</span>
            </div>
          </div>
          <div class="step-actions">
            <button class="icon-btn edit" title="Edit">✏️</button>
            <button class="icon-btn delete" title="Delete">🗑️</button>
          </div>
        `;
        // Edit
        card.querySelector(".edit").addEventListener("click", () => {
          const newName = prompt("Edit step name:", step.name);
          if (newName) step.name = newName;
          renderSteps(searchInput.value);
        });
        // Delete
        card.querySelector(".delete").addEventListener("click", () => {
          if (confirm("Delete this step?")) {
            steps = steps.filter((s) => s.id !== step.id);
            renderSteps(searchInput.value);
          }
        });
        stepsContainer.appendChild(card);
      });
    }

    addStepBtn.addEventListener("click", () => {
      const name = prompt("Enter step name:");
      if (!name) return;
      const desc = prompt("Enter description:");
      const role = prompt("Enter role (e.g., Reviewer, Approver, Draft):", "Draft");
      steps.push({
        id: Date.now(),
        name,
        desc: desc || "",
        role: role || "",
      });
      renderSteps(searchInput.value);
    });

    searchInput.addEventListener("input", (e) => {
      renderSteps(e.target.value);
    });

    renderSteps();