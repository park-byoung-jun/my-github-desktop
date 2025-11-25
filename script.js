// 모달 요소 가져오기
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const closeBtn = document.querySelector('.close-btn');

// 차량 카드 데이터 매핑
const carData = {
    'supra': '토요타 수프라 MK4',
    'gtr': '닛산 스카이라인 GT-R R34',
    'nsx': '혼다 NSX',
    'rx7': '마쓰다 RX-7 FD',
    'm3': 'BMW M3 E36',
    'porsche': '포르쉐 911 (993)'
};

// 모든 차량 카드에 클릭 이벤트 추가
document.querySelectorAll('.car-card').forEach(card => {
    card.addEventListener('click', function() {
        const carId = this.getAttribute('data-car');
        const imageUrl = this.getAttribute('data-image');
        const carName = carData[carId] || '차량';
        
        // 모달에 이미지와 제목 설정
        modalImage.src = imageUrl;
        modalImage.alt = carName;
        modalTitle.textContent = carName;
        
        // 모달 표시
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // 배경 스크롤 방지
    });
});

// 닫기 버튼 클릭 이벤트
closeBtn.addEventListener('click', function() {
    closeModal();
});

// 모달 배경 클릭 시 닫기
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// ESC 키로 모달 닫기
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// 모달 닫기 함수
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // 배경 스크롤 복원
    
    // 이미지 로딩 에러 처리
    modalImage.onerror = function() {
        this.src = 'https://via.placeholder.com/800x500/000000/00ffff?text=이미지를+불러올+수+없습니다';
    };
}

// 이미지 로딩 에러 처리
modalImage.addEventListener('error', function() {
    this.src = 'https://via.placeholder.com/800x500/000000/00ffff?text=이미지를+불러올+수+없습니다';
});

