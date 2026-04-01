const d = new Date();
if (document.getElementById('today-date')) {
    document.getElementById('today-date').textContent =
        d.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

const FIXED_SUBJECTS = [
    { code: "1BS1-01", name: "Engineering Mathematics – I", fail: false },
    { code: "1BS1-02", name: "Engineering Physics", fail: true },
    { code: "1ES1-01", name: "Basic Civil Engineering", fail: false },
    { code: "1CS1-01", name: "Programming for Problem Solving", fail: false },
    { code: "1HS1-01", name: "Human Values & Professional Ethics", fail: false },
];

function genMarks() {
    const rows = [];
    let totalObtained = 0, totalMax = 0, backlogs = 0;

    FIXED_SUBJECTS.forEach(sub => {
        let theory, internal, total, grade, status;
        if (sub.fail) {
            theory = Math.floor(Math.random() * 12) + 4;
            internal = Math.floor(Math.random() * 7) + 5;
            total = theory + internal;
            grade = "F"; status = "BACK"; backlogs++;
        } else {
            total = Math.floor(Math.random() * 16) + 50; // 50–65
            internal = Math.floor(Math.random() * 6) + 12; // 12–17
            theory = total - internal;
            grade = total >= 65 ? "B" : total >= 55 ? "C" : "D";
            status = "PASS";
        }
        totalObtained += total;
        totalMax += 100;
        rows.push({ sub, theory, internal, total, grade, status });
    });

    return { rows, totalObtained, totalMax, backlogs };
}

function fetchResult() {
    const roll = document.getElementById('roll').value.trim();
    const sname = document.getElementById('sname').value.trim();
    const course = document.getElementById('course').value;
    const sem = document.getElementById('sem').value;
    const eyear = document.getElementById('eyear').value;

    if (!roll || !sname || !course || !sem) {
        alert('⚠️ Please fill all required fields!'); return;
    }

    const overlay = document.getElementById('loading-overlay');
    overlay.classList.add('show');

    setTimeout(() => {
        overlay.classList.remove('show');

        document.getElementById('r-name').textContent = sname.toUpperCase();
        document.getElementById('r-roll').textContent = roll.toUpperCase();
        document.getElementById('r-course').textContent = course;
        document.getElementById('r-sem').textContent = sem;
        document.getElementById('r-year').textContent = eyear;
        document.getElementById('r-enroll').textContent = 'RTU/' + roll.toUpperCase();

        const { rows, totalObtained, totalMax, backlogs } = genMarks();

        const tbody = document.getElementById('marks-table');
        tbody.innerHTML = '';
        rows.forEach(r => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
  <td>${r.sub.code}</td>
  <td>${r.sub.name}</td>
  <td>100</td>
  <td class="${r.theory < 28 ? 'fail' : ''}">${r.theory}</td>
  <td>${r.internal}</td>
  <td class="${r.total < 40 ? 'fail' : ''}">${r.total}</td>
  <td class="${r.grade === 'F' ? 'fail' : ''}">${r.grade}</td>
  <td class="${r.status === 'BACK' ? 'backlog' : 'pass'}">${r.status}</td>
`;
            tbody.appendChild(tr);
        });

        const pct = (totalObtained / totalMax) * 100;
        let ovGrade = 'F';
        if (backlogs === 0) {
            if (pct >= 85) ovGrade = 'O (Outstanding)';
            else if (pct >= 75) ovGrade = 'A+ (Excellent)';
            else if (pct >= 65) ovGrade = 'A (Very Good)';
            else if (pct >= 55) ovGrade = 'B+ (Good)';
            else if (pct >= 50) ovGrade = 'B (Above Avg)';
            else if (pct >= 40) ovGrade = 'C (Average)';
            else ovGrade = 'P (Pass)';
        }

        document.getElementById('r-total').textContent = totalObtained;
        document.getElementById('r-max').textContent = totalMax;
        document.getElementById('r-grade').textContent = ovGrade;
        document.getElementById('r-back').textContent = backlogs;
        
        const statusElem = document.getElementById('r-status');
        if (backlogs > 0) {
            statusElem.innerHTML = '<span class="fail-stamp">FAIL</span>';
        } else {
            statusElem.innerHTML = '<span style="color:#1a7a1a; font-weight:800; font-size:22px;">PASS</span>';
        }

        document.getElementById('form-section').style.display = 'none';
        document.getElementById('result-section').style.display = 'block';
        document.getElementById('result-section').scrollIntoView({ behavior: 'smooth' });

    }, 3200);
}

function resetForm() {
    document.getElementById('roll').value = '';
    document.getElementById('sname').value = '';
    document.getElementById('course').value = '';
    document.getElementById('sem').value = '';
    document.getElementById('dob').value = '';
    document.getElementById('form-section').style.display = 'block';
    document.getElementById('result-section').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
