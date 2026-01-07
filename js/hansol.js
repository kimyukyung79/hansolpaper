$(function(){
    $(function() {
    $('nav > ul > li').mouseenter(function() {
        $('.headerbg').slideDown();
        $(this).find('ul').css('visibility', 'visible');
        $(this).find('ul li').animate({
            opacity: 1
        }, 300);
    });

    $('nav > ul > li').mouseleave(function() {
        $('.headerbg').slideUp();
        var $targetUl = $(this).find('ul');
        $(this).find('ul li').animate({
            opacity: 0
        }, 300, function() {
            $targetUl.css('visibility', 'hidden');
        });
    });
});
})


