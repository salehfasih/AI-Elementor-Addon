<?php 

/**
 * Plugin Name: Elementor Addon
 * Description: A custom Elementor addon plugin.    
 * Version: 1.0.0
 * Author: Muhamamd Saleh  
 * License: GPL2
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: elementor-addon
 * Domain Path: /languages
 * Tags: elementor, addon, widget, extension
 * Requires at least: 5.0
 * Requires PHP: 7.0
 * WC requires at least: 3.0
 * WC tested up to: 7.0
 * Stable tag: 1.0.0
 * Update URI: false
 * Primary Branch: main
 * GitHub Plugin URI:
 * 
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

// Define plugin constants
define( 'EA_VERSION', '1.0.0' );
define( 'EA_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'EA_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'EA_PLUGIN_FILE', __FILE__ );
define( 'EA_MINIMUM_ELEMENTOR_VERSION', '3.0.0' );
define( 'EA_MINIMUM_PHP_VERSION', '7.0' );
define( 'EA_TEXT_DOMAIN', 'elementor-addon' );



add_action('wp_enqueue_scripts', function() {

    wp_enqueue_style('ea-style', EA_PLUGIN_URL . 'assets/css/chat.css', array(), EA_VERSION, 'all');
    // wp_enqueue_script('ea-chat', EA_PLUGIN_URL . 'assets/js/chat.js', array('jquery'), EA_VERSION, true);
    
});

// Load JS also inside Elementor editor panel
add_action('elementor/editor/after_enqueue_scripts', function(){
    wp_enqueue_script('ea-chat', EA_PLUGIN_URL . 'assets/js/chat.js', array('jquery'), EA_VERSION, true);
    //  wp_enqueue_style('ea-style', EA_PLUGIN_URL . 'assets/css/chat.css', array(), EA_VERSION, 'all');
});



function my_elementor_widgets_init() {
    require_once( __DIR__ . '/widgets/ai-editor.php' );
    require_once( __DIR__ . '/widgets/ai-image.php' );

    // if(class_exists('Widget_Base')){

        // Register widget
        \Elementor\Plugin::instance()->widgets_manager->register( new \AI_Text_Editor_Widget() );
        \Elementor\Plugin::instance()->widgets_manager->register( new \AI_Image_Widget() );
    // }
}
add_action( 'elementor/widgets/register', 'my_elementor_widgets_init' );


register_activation_hook( __FILE__, function() {
    if ( ! class_exists('Elementor\Widget_Base') ) {
        deactivate_plugins(plugin_basename(__FILE__));
        wp_die(
            '<div style="color:red;"><strong>Error:</strong> Elementor is not active or not installed. Please install and activate Elementor before activating this addon.</div>',
            'Plugin Activation Error',
            ['back_link' => true]
        );
    }
    flush_rewrite_rules();
});

// ...existing code...
register_deactivation_hook( __FILE__, function() {
    // Actions on plugin deactivation
    // Example: flush rewrite rules
    flush_rewrite_rules();
});

// ...existing code...



add_shortcode("chatbot", function(){

    ob_start();
    include EA_PLUGIN_DIR . 'templates/chatbot.php';
    return ob_get_clean();

});