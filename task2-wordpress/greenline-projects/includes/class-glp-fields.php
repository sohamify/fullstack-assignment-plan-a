<?php
/**
 * Field definitions and helpers shared by the meta box, shortcode, schema
 * and single-page output, so every part of the plugin agrees on keys,
 * allowed values and sanitisation.
 *
 * @package GreenlineProjects
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Project fields.
 */
final class GLP_Fields {

	const LOCATION      = '_glp_location';
	const CONFIGURATION = '_glp_configuration';
	const STATUS        = '_glp_status';
	const PRICE         = '_glp_starting_price';

	/**
	 * Allowed status values (stored value => label).
	 *
	 * @return array<string,string>
	 */
	public static function statuses() {
		return array(
			'ongoing'   => __( 'Ongoing', 'greenline-projects' ),
			'completed' => __( 'Completed', 'greenline-projects' ),
		);
	}

	/**
	 * Returns a valid status or '' for anything not in the allow-list.
	 *
	 * @param mixed $value Raw value.
	 * @return string
	 */
	public static function sanitize_status( $value ) {
		$value = sanitize_key( (string) $value );
		return array_key_exists( $value, self::statuses() ) ? $value : '';
	}

	/**
	 * Price in whole rupees; non-numeric input becomes 0.
	 *
	 * @param mixed $value Raw value (commas allowed, e.g. "85,00,000").
	 * @return int
	 */
	public static function sanitize_price( $value ) {
		return absint( preg_replace( '/[^\d]/', '', (string) $value ) );
	}

	/**
	 * All fields for a project, already sanitised.
	 *
	 * @param int $post_id Project ID.
	 * @return array{location:string,configuration:string,status:string,price:int}
	 */
	public static function get( $post_id ) {
		return array(
			'location'      => (string) get_post_meta( $post_id, self::LOCATION, true ),
			'configuration' => (string) get_post_meta( $post_id, self::CONFIGURATION, true ),
			'status'        => self::sanitize_status( get_post_meta( $post_id, self::STATUS, true ) ),
			'price'         => (int) get_post_meta( $post_id, self::PRICE, true ),
		);
	}

	/**
	 * Formats a price the Indian way: ₹85 Lakh, ₹1.25 Cr.
	 *
	 * @param int $rupees Amount in rupees.
	 * @return string Plain text; escape on output.
	 */
	public static function format_price( $rupees ) {
		$rupees = (int) $rupees;
		if ( $rupees <= 0 ) {
			return __( 'Price on request', 'greenline-projects' );
		}
		if ( $rupees >= 10000000 ) {
			/* translators: %s: amount in crore, e.g. 1.25 */
			return sprintf( __( '₹%s Cr', 'greenline-projects' ), self::trim_decimals( $rupees / 10000000 ) );
		}
		if ( $rupees >= 100000 ) {
			/* translators: %s: amount in lakh, e.g. 85 */
			return sprintf( __( '₹%s Lakh', 'greenline-projects' ), self::trim_decimals( $rupees / 100000 ) );
		}
		return '₹' . number_format_i18n( $rupees );
	}

	/**
	 * 1.50 -> "1.5", 85.00 -> "85".
	 *
	 * @param float $number Number.
	 * @return string
	 */
	private static function trim_decimals( $number ) {
		return rtrim( rtrim( number_format( $number, 2, '.', '' ), '0' ), '.' );
	}
}
