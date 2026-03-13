// بيانات تجريبية (Mock Data)
let chemicals = [
    { name: "حمض الكبريتيك", formula: "H2SO4", qty: 10, risk: "toxic", shelf: "A1" },
    { name: "إيثانول", formula: "C2H5OH", qty: 25, risk: "flammable", shelf: "B3" },
    { name: "كلوريد الصوديوم", formula: "NaCl", qty: 50, risk: "safe", shelf: "C1" }
];

const inventoryBody = document.getElementById('inventory-body');

// دالة عرض البيانات في الجدول
function renderTable() {
    inventoryBody.innerHTML = "";
    chemicals.forEach((item, index) => {
        const row = `
            <tr>
                <td>${item.name}</td>
                <td>${item.formula}</td>
                <td>${item.qty}</td>
                <td><span class="badge ${item.risk}">${translateRisk(item.risk)}</span></td>
                <td>${item.shelf}</td>
                <td>
                    <button onclick="deleteItem(${index})" style="color:red; border:none; background:none; cursor:pointer">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        inventoryBody.innerHTML += row;
    });
}

function translateRisk(risk) {
    const map = { safe: "آمنة", toxic: "سامة", flammable: "قابل للاشتعال" };
    return map[risk] || risk;
}

// وظائف النافذة المنبثقة
function openModal() { document.getElementById('addModal').style.display = 'flex'; }
function closeModal() { document.getElementById('addModal').style.display = 'none'; }

// إضافة مادة جديدة
document.getElementById('chemForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const newChem = {
        name: document.getElementById('name').value,
        formula: document.getElementById('formula').value,
        qty: document.getElementById('qty').value,
        risk: document.getElementById('risk').value,
        shelf: "D1" // افتراضي
    };
    
    chemicals.push(newChem);
    renderTable();
    closeModal();
    this.reset();
});

function deleteItem(index) {
    chemicals.splice(index, 1);
    renderTable();
}

// تشغيل العرض عند التحميل
renderTable();