(function() {
    tinymce.PluginManager.add( 'figureImage', function( editor, url ) {
        url = url.replace("/js","/");
        editor.addButton('figureImage', {
            title: 'Добавить значок файла',
            cmd: 'figureImage',
            image: url + 'images/icons_dok.png',
        });
 
        editor.addCommand('figureImage', function() {
            var selected_text = editor.selection.getContent({
                'format': 'html'
            });
            // Проверяем, что пользователь выделил текст для редактирования
            /*
			if (selected_text.length === 0) {
                alert('Выберите текст для редактирования!');
                return;
            }
			*/
            var openTag = '<div class="file">';
            var closeTag = '</div>';
            var return_text = openTag + selected_text + closeTag;
            editor.execCommand('mceReplaceContent', false, return_text);
            return;
        });
    });
})();