<?php
/**
 * Shows the project details above the content on single project pages, so
 * the fields appear with any theme, without a custom template.
 *
 * @package GreenlineProjects
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Single project details box.
 */
final class GLP_Single {

	/**
	 * Hooks.
	 */
	public static function init() {
		add_filter( 'the_content', array( __CLASS__, 'prepend_details' ) );
	}

	/**
	 * Prepends the details box in the main loop of a single project only.
	 *
	 * @param string $content Post content.
	 * @return string
	 */
	public static function prepend_details( $content ) {
		if ( ! is_singular( GLP_Post_Type::POST_TYPE ) || ! in_the_loop() || ! is_main_query() ) {
			return $content;
		}

		$f        = GLP_Fields::get( get_the_ID() );
		$statuses = GLP_Fields::statuses();
		$rows     = array(
			__( 'Location', 'greenline-projects' )       => $f['location'],
			__( 'Configuration', 'greenline-projects' )  => $f['configuration'],
			__( 'Status', 'greenline-projects' )         => $statuses[ $f['status'] ] ?? '',
			__( 'Starting price', 'greenline-projects' ) => GLP_Fields::format_price( $f['price'] ),
		);

		$html = '<dl class="glp-details">';
		foreach ( $rows as $label => $value ) {
			if ( '' === $value ) {
				continue;
			}
			$html .= '<div><dt>' . esc_html( $label ) . '</dt><dd>' . esc_html( $value ) . '</dd></div>';
		}
		$html .= '</dl>';

		return $html . $content;
	}
}
