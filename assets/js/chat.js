// jQuery(document).ready(function () {
//     // Handle AI Suggestion input
//     jQuery(document).on('keypress', '.elementor-control-input-wrapper input[data-setting="ai_suggestion"]', function (e) {
//         if (e.which === 13) { // Enter key
//             var val = jQuery(this).val();
//             console.log(val);
//             var $list = jQuery('#ai-suggestion-list');
//             $list.html('');
//             if (val.length < 3) return;

//             jQuery.ajax({
//                 url: `https://text.pollinations.ai/${val}`,
//                 method: 'GET',
//                 success: function (result) {
//                     let html = nl2br(result);
//                     $list.html(html);

//                     // ---- INSERT INTO ELEMENTOR WYSIWYG ----
//                     // Find active WYSIWYG textarea
//                     var $textarea = jQuery('.elementor-control-editor .wp-editor-area');
//                     if ($textarea.length) {
//                         var editorId = $textarea.attr('id');
//                         console.log("Detected editor:", editorId);

//                         // If TinyMCE editor is active
//                         if (window.tinymce && tinymce.get(editorId)) {
//                             tinymce.get(editorId).setContent(html); // Set AI response as content
//                         } else {
//                             // Fallback: plain textarea
//                             $textarea.val(html).trigger('input');
//                         }
//                     }
//                 },
//                 error: function () {
//                     $list.html('<div style="color:red;">No suggestion found.</div>');
//                 }
//             });
//             e.preventDefault();
//         }
//     });

//     // Handle AI Image Form
//     jQuery('#image_form').on('submit', function (event) {
//         event.preventDefault();
//         var userInput = jQuery('#image_input').val().trim();
//         if (!userInput) return;

//         var encoded = encodeURIComponent(userInput);
//         var url = `https://image.pollinations.ai/prompt/${encoded}?width=1080&height=1080&seed=100&nologo=true&model=3d-render`;

//         fetch(url)
//             .then(res => res.blob())
//             .then(blob => {
//                 const imgUrl = URL.createObjectURL(blob);
//                 jQuery('#image_message').html(`<img src="${imgUrl}" alt="${userInput}" style="max-width:100%; border-radius:8px;">`);
//             })
//             .catch(err => console.error(err));
//     });

//     // Linebreak converter
//     function nl2br(str, is_xhtml) {
//         if (typeof str === 'undefined' || str === null) {
//             return '';
//         }
//         var breakTag = (is_xhtml || typeof is_xhtml === 'undefined') ? '<br />' : '<br>';
//         return (str + '').replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g, '$1' + breakTag + '$2');
//     }
// });


jQuery(window).on('elementor:init', function () {
    // Elementor editor ready
    console.log("Elementor editor initialized");

    jQuery(document).on('keydown', '.elementor-control-input-wrapper input[data-setting="ai_suggestion"]', function (e) {
        if (e.which === 13) { // Enter key
            e.preventDefault();
            var val = jQuery(this).val().trim();
            console.log("AI input:", val);

            var $list = jQuery('#ai-suggestion-list');
            $list.html('');
            if (val.length < 3) return;

            jQuery.ajax({
                url: `https://text.pollinations.ai/${val}`,
                method: 'GET',
                success: function (result) {
                    let html = nl2br(result);
                    $list.html(html);

                    // Get Elementor WYSIWYG control
                    var $textarea = jQuery('.elementor-control-editor .wp-editor-area');
                    if ($textarea.length) {
                        var editorId = $textarea.attr('id');
                        console.log("Detected editor:", editorId);

                        if (window.tinymce && tinymce.get(editorId)) {
                            tinymce.get(editorId).setContent(html); // AI text replace
                        } else {
                            $textarea.val(html).trigger('input');
                        }
                    }
                },
                error: function () {
                    $list.html('<div style="color:red;">No suggestion found.</div>');
                }
            });
        }
    });



    jQuery(document).on('keypress', '.elementor-control-input-wrapper input[data-setting="ai_image_suggestion"]', function (e) {
        if (e.which === 13) { // Enter key
            var userInput = jQuery(this).val();
             var $list = jQuery('#ai-suggestion-list');
             var width = jQuery(".elementor-control-ai_image_width input[data-setting='size']").val();
             var height = jQuery(".elementor-control-ai_image_height input[data-setting='size']").val();
             var random = jQuery(".elementor-control-ai_image_random input[data-setting='size']").val();
            $list.html('');
            console.log(userInput);
            if (!userInput) return;

        var encoded = encodeURIComponent(userInput);
        var url = `https://image.pollinations.ai/prompt/${encoded}?width=${width}&height=${height}&seed=${random}&nologo=true&model=3d-render`;

        fetch(url)
            .then(res => res.blob())
            .then(blob => {
                const imgUrl = URL.createObjectURL(blob);
                // $list.html(`<img src="${imgUrl}" alt="${userInput}" style="max-width:100%; border-radius:5px;">`);
                var html = `<img src="${imgUrl}" style="width:100%;" alt="${userInput}" style="max-width:100%; border-radius:5px;">`;
                console.log(html);
                var $textarea = jQuery('.elementor-control-editor .wp-editor-area');
                    if ($textarea.length) {
                        var editorId = $textarea.attr('id');
                        console.log("Detected editor:", editorId);

                        if (window.tinymce && tinymce.get(editorId)) {
                            tinymce.get(editorId).setContent(html); // AI text replace
                        } else {
                            $textarea.val(html).trigger('input');
                        }
                    }
            })
            .catch(err => console.error(err));
            e.preventDefault();
        }
    });

    function nl2br(str, is_xhtml) {
        if (typeof str === 'undefined' || str === null) {
            return '';
        }
        var breakTag = (is_xhtml || typeof is_xhtml === 'undefined') ? '<br />' : '<br>';
        return (str + '').replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g, '$1' + breakTag + '$2');
    }
});
