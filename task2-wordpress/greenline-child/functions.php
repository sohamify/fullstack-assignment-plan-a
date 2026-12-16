<?php
/**
 * Greenline Child theme functions.
 *
 * @package GreenlineChild
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Enqueue the child stylesheet. Twenty Twenty-Five is a block theme and
 * loads its own styles via theme.json, so the parent's style.css doesn't
 * need to be enqueued separately.
 */
add_action(
	'wp_enqueue_scripts',
	static function () {
		wp_enqueue_style(
			'greenline-child',
			get_stylesheet_uri(),
			array(),
			wp_get_theme()->get( 'Version' )
		);
	}
);
