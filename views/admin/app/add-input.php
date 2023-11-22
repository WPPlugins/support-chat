<div class="wpsaio-app-input-wrap <?php echo esc_attr($state); ?>" data-appname="<?php echo esc_attr($type); ?>">
    <div class="wpsaio-handler-sort">
        <span class="saio-icon-sort"></span>
        <div class="wp-saio-icon wp-saio-icon-<?php echo esc_attr($type); ?>"><?php echo $icon; ?></div>
        <div class="wp-saio-title"><?php echo $title; ?></div>
    </div>
    <div class="wpsaio-input-content">
        <div class="wp-saio-input-wrap">
            <?php echo $inputs; ?>
        </div>
    </div>
</div>