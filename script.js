document.addEventListener('DOMContentLoaded', () => {
    const dishCards = Array.from(document.querySelectorAll('.dish-card'));
    if (!dishCards.length) return;

    function clearPopped(exceptCard = null) {
        dishCards.forEach((card) => {
            if (card !== exceptCard && card.classList.contains('is-popped')) {
                card.classList.remove('is-popped');
                card.setAttribute('aria-pressed', 'false');
            }
        });
    }

    function toggleCard(card) {
        const willPop = !card.classList.contains('is-popped');
        clearPopped(card);
        card.classList.toggle('is-popped', willPop);
        card.setAttribute('aria-pressed', willPop ? 'true' : 'false');
    }

    dishCards.forEach((card) => {
        card.addEventListener('pointerup', (event) => {
            if (event.pointerType === 'touch' || event.pointerType === 'pen') {
                toggleCard(card);
            }
        });

        card.addEventListener('mouseleave', () => {
            if (card.classList.contains('is-popped')) {
                card.classList.remove('is-popped');
                card.setAttribute('aria-pressed', 'false');
            }
        });

        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleCard(card);
            } else if (event.key === 'Escape') {
                clearPopped();
            }
        });
    });

    document.addEventListener('pointerdown', (event) => {
        if (!event.target.closest('.dish-card')) {
            clearPopped();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            clearPopped();
        }
    });
});
