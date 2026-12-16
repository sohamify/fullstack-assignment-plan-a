<?php
/**
 * JSON-LD structured data on single project pages.
 *
 * Output is a RealEstateListing (the page) whose subject is an
 * ApartmentComplex (the building) and whose offer is the starting price.
 * RealEstateListing can carry "offers"; a Place like ApartmentComplex can't,
 * which is why the two are combined this way.
 *
 * @package GreenlineProjects
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Schema output.
 */
final class GLP_Schema {

	/**
	 * Hooks.
	 */
	public static function init() {
		add_action( 'wp_head', array( __CLASS__, 'output' ) );
	}

	/**
	 * Builds the schema array for a project.
	 *
	 * @param int $post_id Project ID.
	 * @return array<string,mixed>
	 */
	public static function build( $post_id ) {
		$f         = GLP_Fields::get( $post_id );
		$url       = get_permalink( $post_id );
		$name      = wp_strip_all_tags( get_the_title( $post_id ) );
		$statuses  = GLP_Fields::statuses();
		$excerpt   = wp_strip_all_tags( get_the_excerpt( $post_id ) );
		$image_url = get_the_post_thumbnail_url( $post_id, 'large' );

		$complex = array(
			'@type' => 'ApartmentComplex',
			'@id'   => $url . '#complex',
			'name'  => $name,
			'url'   => $url,
		);
		if ( $excerpt ) {
			$complex['description'] = $excerpt;
		}
		if ( $image_url ) {
			$complex['image'] = $image_url;
		}
		if ( $f['location'] ) {
			$complex['address'] = array(
				'@type'           => 'PostalAddress',
				'addressLocality' => $f['location'],
				'addressCountry'  => 'IN',
			);
		}
		$properties = array();
		if ( $f['configuration'] ) {
			$properties[] = array(
				'@type' => 'PropertyValue',
				'name'  => 'Configuration',
				'value' => $f['configuration'],
			);
		}
		if ( $f['status'] ) {
			$properties[] = array(
				'@type' => 'PropertyValue',
				'name'  => 'Project status',
				'value' => $statuses[ $f['status'] ],
			);
		}
		if ( $properties ) {
			$complex['additionalProperty'] = $properties;
		}

		$listing = array(
			'@context'      => 'https://schema.org',
			'@type'         => 'RealEstateListing',
			'@id'           => $url . '#listing',
			'name'          => $name,
			'url'           => $url,
			'datePosted'    => get_the_date( 'c', $post_id ),
			'dateModified'  => get_the_modified_date( 'c', $post_id ),
			'about'         => $complex,
			'provider'      => array(
				'@type' => 'Organization',
				'name'  => 'Greenline Homes',
				'url'   => home_url( '/' ),
			),
		);
		if ( $f['price'] > 0 ) {
			$listing['offers'] = array(
				'@type'         => 'Offer',
				'price'         => $f['price'],
				'priceCurrency' => 'INR',
				'availability'  => 'completed' === $f['status'] ? 'https://schema.org/LimitedAvailability' : 'https://schema.org/PreOrder',
				'url'           => $url,
			);
		}

		/**
		 * Filters the project schema before output.
		 *
		 * @param array $listing Schema data.
		 * @param int   $post_id Project ID.
		 */
		return apply_filters( 'glp_project_schema', $listing, $post_id );
	}

	/**
	 * Prints the JSON-LD script on single project pages.
	 */
	public static function output() {
		if ( ! is_singular( GLP_Post_Type::POST_TYPE ) ) {
			return;
		}
		// wp_json_encode escapes "/" by default, and JSON_HEX_TAG turns < and >
		// into < / >, so a value containing "</script>" can't break out.
		$json = wp_json_encode( self::build( get_queried_object_id() ), JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP );
		if ( $json ) {
			echo "\n<script type=\"application/ld+json\">" . $json . "</script>\n"; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- JSON-encoded with HEX_TAG above.
		}
	}
}
