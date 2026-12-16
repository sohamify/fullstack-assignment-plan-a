<?php
/**
 * Plugin Name:       Greenline Projects
 * Description:       Residential project listings for Greenline Homes: a "Projects" post type with location, configuration, status and price fields, a [greenline_projects] shortcode and JSON-LD schema.
 * Version:           1.0.1
 * Requires at least: 6.4
 * Requires PHP:      7.4
 * Author:            Soham Panji
 * License:           GPL-2.0-or-later
 * Text Domain:       greenline-projects
 *
 * @package GreenlineProjects
 */

// Stop direct access to this file.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'GLP_VERSION', '1.0.1' );
define( 'GLP_FILE', __FILE__ );
define( 'GLP_DIR', plugin_dir_path( __FILE__ ) );
define( 'GLP_URL', plugin_dir_url( __FILE__ ) );

require_once GLP_DIR . 'includes/class-glp-fields.php';
require_once GLP_DIR . 'includes/class-glp-post-type.php';
require_once GLP_DIR . 'includes/class-glp-meta-box.php';
require_once GLP_DIR . 'includes/class-glp-shortcode.php';
require_once GLP_DIR . 'includes/class-glp-schema.php';
require_once GLP_DIR . 'includes/class-glp-single.php';
require_once GLP_DIR . 'includes/class-glp-sample-data.php';

GLP_Post_Type::init();
GLP_Meta_Box::init();
GLP_Shortcode::init();
GLP_Schema::init();
GLP_Single::init();

add_action(
	'init',
	static function () {
		load_plugin_textdomain( 'greenline-projects', false, dirname( plugin_basename( GLP_FILE ) ) . '/languages' );
	}
);

/**
 * Activation: register the post type so its rewrite rules exist, flush them
 * once (flushing on every request is expensive), and add sample projects.
 */
register_activation_hook(
	__FILE__,
	static function () {
		GLP_Post_Type::register();
		GLP_Sample_Data::maybe_create();
		flush_rewrite_rules();
	}
);

register_deactivation_hook(
	__FILE__,
	static function () {
		flush_rewrite_rules();
	}
);
