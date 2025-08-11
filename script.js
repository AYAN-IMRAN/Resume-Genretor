document.addEventListener("DOMContentLoaded", function () {
  let ResumeData;
  let profileImageSrc = "https://via.placeholder.com/120";

  function showAlert(message) {
    alert(message); // You can replace this with Bootstrap modal or toast for better UX
  }

  function getDataFromInput() {
    ResumeData = {
      infoSection: {
        name: document.querySelector("#name").value.trim(),
        jobTitle: document.querySelector("#jobTitle").value.trim(),
        summary: document.querySelector("#summary").value.trim(),
      },
      intrestAndSkills: {
        skills: document.querySelector("#skills").value.trim(),
        hobbies: document.querySelector("#hobbies").value.trim(),
      },
      contactInfo: {
        linkedin: document.querySelector("#linkedin").value.trim(),
        twitter: document.querySelector("#twitter").value.trim(),
        facebook: document.querySelector("#facebook").value.trim(),
        email: document.querySelector("#email").value.trim(),
        phone: document.querySelector("#phone").value.trim(),
        address: document.querySelector("#address").value.trim(),
      },
      experienceSection: {
        expJobTitle: document.querySelector("#expJobTitle").value.trim(),
        company: document.querySelector("#company").value.trim(),
        fromDate: document.querySelector("#fromDate").value,
        toDate: document.querySelector("#toDate").value,
        jobDesc: document.querySelector("#jobDesc").value.trim(),
      },
    };
  }

  function generateResume() {
    const skills = ResumeData.intrestAndSkills.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter((skill) => skill)
      .map((skill) => `<li>${skill}</li>`)
      .join("");

    const hobbies = ResumeData.intrestAndSkills.hobbies
      .split(",")
      .map((hobby) => hobby.trim())
      .filter((hobby) => hobby)
      .map(
        (hobby) =>
          `<span class="badge bg-secondary me-1">${hobby}</span>`
      )
      .join("");

    const resumeHTML = `
      <div class="resume-header text-center">
        <img src="${profileImageSrc}" class="profile-img mb-3" alt="Profile Picture">
        <h2>${ResumeData.infoSection.name || "Your Name"}</h2>
        <h5>${ResumeData.infoSection.jobTitle || "Job Title"}</h5>
      </div>

      <div class="resume-body">
        <h4>📜 Summary</h4>
        <p>${ResumeData.infoSection.summary || "Professional Summary goes here."}</p>
        <hr>

        <h4>🧠 Skills</h4>
        <ul>${skills || "<li>No skills listed</li>"}</ul>

        <h4>🎯 Interests</h4>
        <div>${hobbies || "No hobbies listed"}</div>
        <hr>

        <h4>🏢 Experience</h4>
        <p><strong>${ResumeData.experienceSection.expJobTitle || "Title"}</strong> at <strong>${ResumeData.experienceSection.company || "Company"}</strong></p>
        <p><em>${ResumeData.experienceSection.fromDate || ""} - ${ResumeData.experienceSection.toDate || ""}</em></p>
        <p>${ResumeData.experienceSection.jobDesc || "Job description not provided."}</p>
        <hr>

        <h4>📞 Contact</h4>
        <ul>
          <li><strong>Email:</strong> ${ResumeData.contactInfo.email}</li>
          <li><strong>Phone:</strong> ${ResumeData.contactInfo.phone}</li>
          <li><strong>Address:</strong> ${ResumeData.contactInfo.address}</li>
        </ul>

        <h5 class="mt-3">🔗 Socials</h5>
        <div class="social-icons">
          <a href="${ResumeData.contactInfo.linkedin}" target="_blank" class="me-2 text-decoration-none text-dark"><i class="bi bi-linkedin" style="font-size: 1.5rem;"></i></a>
          <a href="${ResumeData.contactInfo.twitter}" target="_blank" class="me-2 text-decoration-none text-dark"><i class="bi bi-twitter" style="font-size: 1.5rem;"></i></a>
          <a href="${ResumeData.contactInfo.facebook}" target="_blank" class="me-2 text-decoration-none text-dark"><i class="bi bi-facebook" style="font-size: 1.5rem;"></i></a>
        </div>

        <div class="text-center mt-4">
          <button class="btn btn-success btn-custom" id="download-inline"><i class="bi bi-download"></i> Download PDF</button>
        </div>
      </div>
    `;

    const resumeContainer = document.querySelector("#resume-container");
    resumeContainer.innerHTML = resumeHTML;
    resumeContainer.classList.remove("d-none");
    document.querySelector("#input-container").style.display = "none";
    document.querySelector("#download-resume").classList.remove("d-none");

    // Add inline download functionality
    setTimeout(() => {
      document.querySelector("#download-inline").addEventListener("click", downloadPDF);
    }, 100);
  }

  function downloadPDF() {
    const element = document.getElementById("resume-container");

    const opt = {
      margin: 0.3,
      filename: "resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  }

  // Main generate button
  document.querySelector("#generate-resume").addEventListener("click", () => {
    getDataFromInput();

    const imageInput = document.querySelector("#profileImage");
    if (imageInput.files && imageInput.files[0]) {
      const reader = new FileReader();
      reader.onload = function (e) {
        profileImageSrc = e.target.result;
        generateResume();
      };
      reader.readAsDataURL(imageInput.files[0]);
    } else {
      generateResume();
    }
  });

  // Global download button
  document.querySelector("#download-resume").addEventListener("click", downloadPDF);
});
