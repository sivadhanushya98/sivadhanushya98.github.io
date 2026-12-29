// aHR0cHM6Ly9naXRodWIuY29tL2x1b3N0MjYvYWNhZGVtaWMtaG9tZXBhZ2U=
$(function () {
    lazyLoadOptions = {
        scrollDirection: 'vertical',
        effect: 'fadeIn',
        effectTime: 300,
        placeholder: "",
        onError: function(element) {
            console.log('[lazyload] Error loading ' + element.data('src'));
        },
        afterLoad: function(element) {
            if (element.is('img')) {
                // remove background-image style
                element.css('background-image', 'none');
                element.css('min-height', '0');
            } else if (element.is('div')) {
                // set the style to background-size: cover; 
                element.css('background-size', 'cover');
                element.css('background-position', 'center');
            }
        }
    }

    $('img.lazy, div.lazy:not(.always-load)').Lazy({visibleOnly: true, ...lazyLoadOptions});
    $('div.lazy.always-load').Lazy({visibleOnly: false, ...lazyLoadOptions});

    $('[data-toggle="tooltip"]').tooltip()

    var $grid = $('.grid').masonry({
        "percentPosition": true,
        "itemSelector": ".grid-item",
        "columnWidth": ".grid-sizer"
    });
    // layout Masonry after each image loads
    $grid.imagesLoaded().progress(function () {
        $grid.masonry('layout');
    });

    $(".lazy").on("load", function () {
        $grid.masonry('layout');
    });
})

// Show the full publication figure over the page instead of navigating to the image file.
document.addEventListener('click', function (e) {
    var link = e.target.closest('a[data-full-figure]');
    if (!link) return;
    e.preventDefault();
    var overlay = document.createElement('div');
    overlay.className = 'figure-overlay';
    overlay.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.75);cursor:zoom-out';
    var img = document.createElement('img');
    img.src = link.getAttribute('href');
    img.alt = 'Full figure';
    img.style.cssText = 'max-width:95%;max-height:95%;background:#fff;padding:12px;border-radius:6px';
    overlay.appendChild(img);
    function close() {
        overlay.remove();
        document.removeEventListener('keydown', onKey);
    }
    function onKey(ev) { if (ev.key === 'Escape') close(); }
    overlay.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
});

// BibTeX: show or hide the entry under a paper, and copy it
document.addEventListener('click', function (e) {
    var toggle = e.target.closest('a[data-bibtex-toggle]');
    if (toggle) {
        e.preventDefault();
        toggle.parentNode.nextElementSibling.classList.toggle('d-none');
        return;
    }
    var button = e.target.closest('button[data-bibtex-copy]');
    if (!button) return;
    var pre = button.previousElementSibling;
    var selectText = function () {
        var range = document.createRange();
        range.selectNodeContents(pre);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = 'Selected, press Ctrl/Cmd+C';
    };
    if (!navigator.clipboard) return selectText();
    navigator.clipboard.writeText(pre.textContent).then(function () {
        button.textContent = 'Copied';
        setTimeout(function () { button.textContent = 'Copy'; }, 1500);
    }, selectText);
});
