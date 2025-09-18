jQuery(document).ready(function () {
    jQuery('#chat_form').on('submit', function (event) {
        event.preventDefault();
        var userInput = jQuery('#user_input').val();
        var chatBox = jQuery('#chat_message');

        jQuery.ajax({
            url: `https://text.pollinations.ai/${userInput}`,
            method: 'GET',
            success: function (result) {
                let html= nl2br(result)
                jQuery('#chat_message').html(html);
            },
            error: function (xhr, status, error) {
                console.error(error);
            }
        });
    });

    jQuery('#image_form').on('submit', function (event) {
    event.preventDefault();
    var userInput = jQuery('#image_input').val().trim();
    if (!userInput) return;

    var encoded = encodeURIComponent(userInput);
    var url = `https://image.pollinations.ai/prompt/${encoded}?width=1080&height=1080&seed=100&nologo=true&model=3d-render`;

    fetch(url)
      .then(res => res.blob())
      .then(blob => {
          const imgUrl = URL.createObjectURL(blob);
          jQuery('#image_message').html(`<img src="${imgUrl}" alt="${userInput}" style="max-width:100%; border-radius:8px;">`);
      })
      .catch(err => console.error(err));
});


function nl2br (str, is_xhtml) {
    if (typeof str === 'undefined' || str === null) {
        return '';
    }
    var breakTag = (is_xhtml || typeof is_xhtml === 'undefined') ? '<br />' : '<br>';
    return (str + '').replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g, '$1' + breakTag + '$2');
}

});