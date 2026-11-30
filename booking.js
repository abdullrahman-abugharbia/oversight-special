const form = document.querySelector('form');
const service = document.querySelector('#service');
const city = document.querySelector('#city');
const district = document.querySelector('#district');
const area = document.querySelector('#area');
const notes = document.querySelector('#notes');
const message = document.querySelector('#message');

for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => {
    service.value = link.dataset.service;
  });
}

form.addEventListener('submit', (event) => {
  for (const field of [city, district]) {
    field.value = field.value.trim();
    if (!field.reportValidity()) {
      event.preventDefault();
      return;
    }
  }
  const lines = [
    'السلام عليكم، أبي عرض سعر من أوفرسايت.',
    'الخدمة: ' + service.value,
    'المدينة أو المحافظة: ' + city.value,
    'الحي: ' + district.value,
    'المساحة التقريبية: ' + area.value + ' م²',
  ];
  if (notes.value.trim()) lines.push('ملاحظات: ' + notes.value.trim());
  message.value = lines.join('\n');
});
