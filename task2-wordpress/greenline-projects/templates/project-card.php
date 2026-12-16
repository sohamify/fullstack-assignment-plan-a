<?php
/**
 * One project card in the [greenline_projects] grid.
 *
 * Override in a theme: {theme}/greenline-projects/project-card.php
 *
 * Available variables:
 *   int    $post_id
 *   array  $project  location, configuration, status, price (sanitised)
 *   array  $statuses status value => label
 *
 * @package GreenlineProjects
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$glp_status_label = $statuses[ $project['status'] ] ?? '';
$glp_permalink    = get_permalink( $post_id );
$glp_title        = get_the_title( $post_id );
?>
<li class="glp-card">
	<a class="glp-card__media" href="<?php echo esc_url( $glp_permalink ); ?>" tabindex="-1" aria-hidden="true">
		<?php
		if ( has_post_thumbnail( $post_id ) ) {
			echo get_the_post_thumbnail(
				$post_id,
				'medium_large',
				array(
					'loading' => 'lazy',
					'sizes'   => '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
				)
			);
		} else {
			echo '<span class="glp-card__placeholder"></span>';
		}
		?>
		<?php if ( $glp_status_label ) : ?>
			<span class="glp-badge glp-badge--<?php echo esc_attr( $project['status'] ); ?>"><?php echo esc_html( $glp_status_label ); ?></span>
		<?php endif; ?>
	</a>
	<div class="glp-card__body">
		<h3 class="glp-card__title">
			<a href="<?php echo esc_url( $glp_permalink ); ?>"><?php echo esc_html( $glp_title ); ?></a>
		</h3>
		<?php if ( $project['location'] ) : ?>
			<p class="glp-card__location"><?php echo esc_html( $project['location'] ); ?></p>
		<?php endif; ?>
		<dl class="glp-card__meta">
			<?php if ( $project['configuration'] ) : ?>
				<div>
					<dt><?php esc_html_e( 'Configuration', 'greenline-projects' ); ?></dt>
					<dd><?php echo esc_html( $project['configuration'] ); ?></dd>
				</div>
			<?php endif; ?>
			<div>
				<dt><?php esc_html_e( 'Starting at', 'greenline-projects' ); ?></dt>
				<dd><?php echo esc_html( GLP_Fields::format_price( $project['price'] ) ); ?></dd>
			</div>
		</dl>
		<a class="glp-card__link" href="<?php echo esc_url( $glp_permalink ); ?>">
			<?php esc_html_e( 'View details', 'greenline-projects' ); ?>
			<span class="screen-reader-text"><?php echo esc_html( $glp_title ); ?></span>
		</a>
	</div>
</li>
