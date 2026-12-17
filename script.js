const form=document.getElementById('applyForm');
form.addEventListener('submit',function(e){
 e.preventDefault();
 const data=Object.fromEntries(new FormData(form).entries());
 const note=document.getElementById('formNote');
 note.textContent='홈페이지 디자인 시안 확인용입니다. 실제 개인정보 접수는 아직 연결되지 않았습니다. 공개 전 접수용 Google Forms 또는 안전한 폼 서비스를 연결해야 합니다.';
 alert('현재는 홈페이지 시안 단계입니다. 실제 지원 접수 기능은 배포 전에 연결해야 합니다.');
});
document.querySelectorAll('[data-job]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('jobSelect').value=a.dataset.job;}));
