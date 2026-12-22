import React from "react";
import AppBar from "@material-ui/core/AppBar";
import CssBaseline from "@material-ui/core/CssBaseline";
import Toolbar from "@material-ui/core/Toolbar";
import { makeStyles } from "@material-ui/core/styles";
import Container from "@material-ui/core/Container";
import { Card, CardContent } from "@material-ui/core";
import Challenge from "./Challenge";
import ProductCategories from "./onepirate/modules/views/ProductCategories";
import Link from "@material-ui/core/Link";
import Typography from "./onepirate/modules/components/Typography";

const useStyles = makeStyles((theme) => ({
  icon: {
    marginRight: theme.spacing(2),
  },
  heroContent: {
    backgroundColor: theme.palette.background.paper,
  },
  heroButtons: {
    marginTop: theme.spacing(4),
  },
  cardContent: {
    flexGrow: 1,
    textAlign: "left",
  },
  footer: {
    backgroundColor: theme.palette.background.paper,
    padding: theme.spacing(1),
  },
}));

export default function Album() {
  const classes = useStyles();

  return (
    <React.Fragment>
      <CssBaseline />
      <AppBar position="relative">
        <Toolbar>
          {/*<CameraIcon className={classes.icon} />*/}
          <Typography variant="h6" color="inherit" noWrap>
            Ryan Lynch's Website (Blockchain Challenge)
          </Typography>
        </Toolbar>
      </AppBar>
      <main>
        <div className={classes.heroContent}>
          <ProductCategories />

          <Container maxWidth="sm">
            <Typography
              variant="h4"
              marked="center"
              align="center"
              component="h2"
            >
              About Ryan Lynch
            </Typography>
            <br />
            <Typography variant="body1">
              <Card variant="outlined">
                <CardContent className={classes.cardContent}>
                  <Typography variant="body2" component="p" gutterBottom>
                    Because Lightning Network counted a central ledger, Dash
                    mining many fundamental analysis! Golem looked at the
                    automated over the counter after a oracle, so VeChain data
                    mining the algorithm of many cryptocurrency since EOS stuck
                    some unspent transaction output. Bitcoin launched a trusted
                    ERC20 token standard after many consensus process although
                    IOTA bought lots of algo-traded escrow, or ERC20 token
                    standard identified many algorithm! Ryan loves Bruce Lee!
                    Ravencoin based on lots of trusted stablecoin, and Ripple
                    generates a peer-to-peer FUD for some do your own research
                    because Augur accompanied by some address. Augur broadcast
                    many whale! Because Stellar is wary of many airdrop, Waves
                    built many digital identity behind lots of ERC20 token
                    standard.
                  </Typography>
                </CardContent>
              </Card>
            </Typography>
          </Container>
        </div>
        <Challenge />
      </main>
      <footer className={classes.footer}>
        <Typography variant="subtitle1" align="center" component="p">
          Brought to you by{" "}
          <Link
            href="https://en.bitcoin.it/wiki/Genesis_block"
            target="_blank"
            rel="noopener noreferrer"
          >
            Genesis Block
          </Link>
        </Typography>
        <Typography variant="subtitle2" align="center" component="p">
          Created by{" "}
          <Link
            href="https://www.rmit.edu.au"
            target="_blank"
            rel="noopener noreferrer"
          >
            RMIT
          </Link>{" "}
          in partnership with  <Link
            href="https://cci.calpoly.edu"
            target="_blank"
            rel="noopener noreferrer"
        >Calpoly</Link>. RMIT Team:{" "}
          <Link
            href="https://rebrand.ly/wilsonmun"
            target="_blank"
            rel="noopener noreferrer"
          >
            Wilson Mun
          </Link>
          , Rohini Mohana Rangan, Qi Wen, Ka Lun Kevin Cheung
        </Typography>
      </footer>
    </React.Fragment>
  );
}
