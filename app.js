$(document).ready(function() {
    $('#eye').click(function() {
        $(this).toggleClass('open');
        $(this).children('i').toggleClass('fa-eye-low-vision fa-eye');
        if($(this).hasClass('open')){
            alert('Mật khẩu sẽ hiển thị');
            $(this).prev().attr('type', 'text');
        }
    });

});