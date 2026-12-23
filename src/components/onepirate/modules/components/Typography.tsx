import React from 'react';
import { createStyles, withStyles } from '@material-ui/core/styles';
import type { Theme, WithStyles } from '@material-ui/core/styles';
import { capitalize } from '@material-ui/core/utils';
import MuiTypography from '@material-ui/core/Typography';
import type { TypographyProps as MuiTypographyProps } from '@material-ui/core/Typography';

const styles = (theme: Theme) => createStyles({
  markedH2Center: {
    height: 4,
    width: 73,
    display: 'block',
    margin: `${theme.spacing(1)}px auto 0`,
    backgroundColor: theme.palette.secondary.main,
  },
  markedH3Center: {
    height: 4,
    width: 55,
    display: 'block',
    margin: `${theme.spacing(1)}px auto 0`,
    backgroundColor: theme.palette.secondary.main,
  },
  markedH4Center: {
    height: 4,
    width: 55,
    display: 'block',
    margin: `${theme.spacing(1)}px auto 0`,
    backgroundColor: theme.palette.secondary.main,
  },
  markedH6Left: {
    height: 2,
    width: 28,
    display: 'block',
    marginTop: theme.spacing(0.5),
    background: 'currentColor',
  },
});

const variantMapping = {
  h1: 'h1',
  h2: 'h1',
  h3: 'h1',
  h4: 'h1',
  h5: 'h3',
  h6: 'h2',
  subtitle1: 'h3',
};

interface TypographyProps
  extends Omit<MuiTypographyProps, 'classes'>,
    WithStyles<typeof styles> {
  component?: React.ElementType;
  marked?: false | 'center' | 'left';
}

function Typography(props: TypographyProps) {
  const { children, classes, marked = false, variant, ...other } = props;
  // Only some variant and position pairs have a style, e.g. markedH4Center.
  const markedClass =
    marked && variant
      ? (`marked${capitalize(variant) + capitalize(marked)}` as keyof typeof classes)
      : null;

  return (
    <MuiTypography variantMapping={variantMapping} variant={variant} {...other}>
      {children}
      {markedClass ? <span className={classes[markedClass]} /> : null}
    </MuiTypography>
  );
}

export default withStyles(styles)(Typography);
