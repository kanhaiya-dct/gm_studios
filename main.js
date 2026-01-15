document.addEventListener('DOMContentLoaded', () => {
    // Main Vertical Resizer (Left vs Right)
    initResizer(
        document.getElementById('resizer-main'),
        document.getElementById('left-column'),
        document.getElementById('right-column'),
        'vertical'
    );

    // Left Column Horizontal Resizers
    initResizer(
        document.getElementById('resizer-op-time'),
        document.getElementById('operations'),
        document.getElementById('timeline'),
        'horizontal'
    );
    initResizer(
        document.getElementById('resizer-time-eff'),
        document.getElementById('timeline'),
        document.getElementById('effects'),
        'horizontal'
    );

    // Right Column Horizontal Resizers
    initResizer(
        document.getElementById('resizer-med-prev'),
        document.getElementById('media'),
        document.getElementById('preview'),
        'horizontal'
    );
    initResizer(
        document.getElementById('resizer-prev-export'),
        document.getElementById('preview'),
        document.getElementById('export'),
        'horizontal'
    );
});

function initResizer(resizer, firstElement, secondElement, direction) {
    let md; // mouse down position
    let firstSize;
    let secondSize;

    resizer.addEventListener('mousedown', (e) => {
        md = {
            e,
            offsetLeft: resizer.offsetLeft,
            offsetTop: resizer.offsetTop,
            firstWidth: firstElement.offsetWidth,
            secondWidth: secondElement.offsetWidth,
            firstHeight: firstElement.offsetHeight,
            secondHeight: secondElement.offsetHeight
        };
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
        
        // Prevent text selection during drag
        document.body.style.userSelect = 'none';
        document.body.style.cursor = direction === 'vertical' ? 'col-resize' : 'row-resize';
    });

    function onMouseMove(e) {
        if (direction === 'vertical') {
            const deltaX = e.clientX - md.e.clientX;
            const newFirstWidth = md.firstWidth + deltaX;
            const newSecondWidth = md.secondWidth - deltaX;

            if (newFirstWidth > 100 && newSecondWidth > 100) {
                firstElement.style.flex = 'none';
                firstElement.style.width = newFirstWidth + 'px';
                secondElement.style.flex = 'none';
                secondElement.style.width = newSecondWidth + 'px';
            }
        } else {
            const deltaY = e.clientY - md.e.clientY;
            const newFirstHeight = md.firstHeight + deltaY;
            const newSecondHeight = md.secondHeight - deltaY;

            if (newFirstHeight > 50 && newSecondHeight > 50) {
                firstElement.style.height = newFirstHeight + 'px';
                secondElement.style.height = newSecondHeight + 'px';
            }
        }
    }

    function onMouseUp() {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        document.body.style.userSelect = 'auto';
        document.body.style.cursor = 'default';
    }
}
