<div class="wpsaio-app-input-wrap <?php echo esc_attr( $state ); ?>" data-appname="<?php echo esc_attr( $type ); ?>">
	<div class="wpsaio-handler-sort">
		<div class="handler-sort">
			<span class="saio-icon-sort"></span>
		</div>
		<div class="wp-saio-icon wp-saio-icon-<?php echo esc_attr( $type ); ?>"><?php echo $icon; ?></div>
		<?php if ($type === 'custom-app') { ?>
			<input require id="wp-saio-custom-app-title-input" class="wp-saio-title" type='text' value='<?php echo $title; ?>' />
		<?php } else { ?>
		<div class="wp-saio-title"><?php echo $title; ?></div>
        <?php } ?>
	</div>
	<div class="wpsaio-input-content">
		<div class="wp-saio-input-wrap">
			<?php echo $inputs; ?>
		</div>
	</div>
</div>