import React, { useEffect, useRef, useState } from "react";
import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import IconButton from "@material-ui/core/IconButton";
import Link from "@material-ui/core/Link";
import { makeStyles } from "@material-ui/core/styles";
import DragIndicatorIcon from "@material-ui/icons/DragIndicator";
import OpenInNewIcon from "@material-ui/icons/OpenInNew";
import Alert from "@material-ui/lab/Alert";
import AlertTitle from "@material-ui/lab/AlertTitle";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import type { DropResult } from "react-beautiful-dnd";
import Typography from "./onepirate/modules/components/Typography";
import blockImage1 from "../images/blockchain-image-1steg.jpg";
import blockImage2 from "../images/blockchain-image-2steg.jpg";
import blockImage3 from "../images/blockchain-image-3steg.jpg";
import blockImage4 from "../images/blockchain-image-4steg.jpg";
import blockImage5 from "../images/blockchain-image-5steg.jpg";
import blockImage6 from "../images/blockchain-image-6steg.jpg";
import blockImage7 from "../images/blockchain-image-7steg.jpg";
import blockImage8 from "../images/blockchain-image-8steg.jpg";
import blockImage9 from "../images/blockchain-image-9steg.jpg";

interface Block {
  id: string;
  image: string;
  name: string;
}

interface ChallengeProps {
  initialBlocks?: Block[];
}

const SOLUTION = ["1", "3", "7", "5", "9", "4", "6", "2", "8"];
const FLAG = "FLAG{250:champic}";

const BLOCKS: Block[] = [
  { id: "1", image: blockImage1, name: "Leather jacket" },
  { id: "2", image: blockImage2, name: "Place setting" },
  { id: "3", image: blockImage3, name: "Rooftop sign" },
  { id: "4", image: blockImage4, name: "Palm trees" },
  { id: "5", image: blockImage5, name: "Blue dresses" },
  { id: "6", image: blockImage6, name: "Pink blazer" },
  { id: "7", image: blockImage7, name: "Navy suit" },
  { id: "8", image: blockImage8, name: "Flying fruit" },
  { id: "9", image: blockImage9, name: "Pink flowers" },
];

// Ordered from a gentle nudge to the full method. None gives away the order.
const HINTS: React.ReactNode[] = [
  "Take another look at Ryan's hobbies. Does every photo match its caption?",
  "Steganography is the art of hiding a message inside something ordinary, like a picture. Ryan left you nine pictures.",
  <>
    Save the original image files (a screenshot won't work) and run each one
    through a{" "}
    <Link
      href="https://futureboy.us/stegano/decinput.html"
      target="_blank"
      rel="noopener noreferrer"
      underline="always"
    >
      steganography decoder
    </Link>
    . You won't need a password.
  </>,
  "Each picture hides two values separated by “>”. The one on the right identifies that block. The one on the left identifies the block before it.",
  "The first block has no parent, so its left side says “Genesis block”. Find the picture whose left side matches the first block's right side, and keep following the links.",
];

const useStyles = makeStyles((theme) => ({
  root: {
    paddingTop: theme.spacing(8),
    paddingBottom: theme.spacing(8),
    textAlign: "left",
  },
  briefing: {
    margin: theme.spacing(3, 0),
  },
  list: {
    padding: theme.spacing(1),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.grey[200],
  },
  listDraggingOver: {
    backgroundColor: theme.palette.primary.light,
  },
  block: {
    display: "flex",
    alignItems: "center",
    marginBottom: theme.spacing(1),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[1],
  },
  blockDragging: {
    boxShadow: theme.shadows[8],
  },
  handle: {
    display: "flex",
    alignItems: "center",
    flexGrow: 1,
    minWidth: 0,
    padding: theme.spacing(1),
    userSelect: "none",
  },
  position: {
    width: theme.spacing(4),
    textAlign: "center",
  },
  image: {
    width: 64,
    height: 64,
    margin: theme.spacing(0, 2, 0, 1),
    objectFit: "cover",
    borderRadius: theme.shape.borderRadius,
  },
  panel: {
    [theme.breakpoints.up("md")]: {
      position: "sticky",
      top: theme.spacing(3),
    },
  },
  result: {
    marginTop: theme.spacing(2),
  },
  flag: {
    fontSize: "1.25rem",
    userSelect: "all",
    overflowWrap: "anywhere",
  },
  hints: {
    marginTop: theme.spacing(4),
  },
  hintList: {
    margin: theme.spacing(2, 0),
    paddingLeft: theme.spacing(3),
    "& li": {
      marginBottom: theme.spacing(1.5),
      lineHeight: 1.5,
    },
  },
}));

const isSolved = (blocks: Block[]) =>
  blocks.every((block, index) => block.id === SOLUTION[index]);

export default function Challenge({ initialBlocks = BLOCKS }: ChallengeProps) {
  const classes = useStyles();
  const [blocks, setBlocks] = useState(initialBlocks);
  // null until the player asks for a check, and again once they change the order
  const [result, setResult] = useState<"solved" | "wrong" | null>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const latestHint = useRef<HTMLLIElement>(null);
  const solved = result === "solved";

  // Reading order continues from the new hint, even when the button goes away.
  useEffect(() => {
    if (hintsShown > 0) {
      latestHint.current?.focus();
    }
  }, [hintsShown]);

  const onDragEnd = ({ source, destination }: DropResult) => {
    if (!destination || destination.index === source.index) {
      return;
    }

    const reordered = Array.from(blocks);
    const [moved] = reordered.splice(source.index, 1);
    reordered.splice(destination.index, 0, moved);
    setBlocks(reordered);
    setResult(null);
  };

  return (
    <Container component="section" className={classes.root} maxWidth="md">
      <Typography variant="h4" marked="center" align="center" component="h2">
        Blockchain Challenge
      </Typography>

      <Card variant="outlined" className={classes.briefing}>
        <CardContent>
          <Typography gutterBottom variant="h5" component="h3">
            Ryan's chain is broken
          </Typography>
          <Typography variant="body1" gutterBottom component="p">
            These nine blocks used to form a chain, but someone shuffled them.
            In a blockchain, every block knows which one came before it. These
            do too, if you know where to look.
          </Typography>
          <Typography variant="body1" component="p">
            Drag the blocks into their original order, first block at the top,
            to recover the flag. Everything you need starts on this page. Take
            your time: you can check your answer as often as you like.
          </Typography>
        </CardContent>
      </Card>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="chain">
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={`${classes.list} ${
                    snapshot.isDraggingOver ? classes.listDraggingOver : ""
                  }`}
                >
                  {blocks.map((block, index) => (
                    <Draggable
                      key={block.id}
                      draggableId={block.id}
                      index={index}
                      isDragDisabled={solved}
                    >
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`${classes.block} ${
                            snapshot.isDragging ? classes.blockDragging : ""
                          }`}
                        >
                          <div
                            {...provided.dragHandleProps}
                            className={classes.handle}
                          >
                            <DragIndicatorIcon color="action" />
                            <span className={classes.position}>
                              {index + 1}
                            </span>
                            {/* A real image, so any browser can save the file. */}
                            <img
                              src={block.image}
                              alt=""
                              draggable={false}
                              className={classes.image}
                            />
                            <span>{block.name}</span>
                          </div>
                          <IconButton
                            component="a"
                            href={block.image}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${block.name} image in a new tab`}
                            title="Open image in a new tab"
                          >
                            <OpenInNewIcon />
                          </IconButton>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </Grid>

        <Grid item xs={12} md={6}>
          <div className={classes.panel}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              onClick={() => setResult(isSolved(blocks) ? "solved" : "wrong")}
            >
              Check my chain
            </Button>
            <div role="status">
              {result === "wrong" && (
                <Alert severity="info" role="presentation" className={classes.result}>
                  <AlertTitle>Not quite, the chain is still broken</AlertTitle>
                  Your blocks are right where you left them. Move them around
                  and check again, or take a hint if you're stuck.
                </Alert>
              )}
              {solved && (
                <Alert
                  severity="success"
                  role="presentation"
                  className={classes.result}
                >
                  <AlertTitle>You repaired the chain!</AlertTitle>
                  Here's your flag:
                  <br />
                  <code className={classes.flag}>{FLAG}</code>
                </Alert>
              )}
            </div>

            <div className={classes.hints}>
              <Typography variant="h6" component="h3">
                Stuck?
              </Typography>
              <Typography variant="body2" component="p">
                {hintsShown === 0
                  ? `There are ${HINTS.length} hints. Each one gives away a little more, so take only what you need.`
                  : `Hint ${hintsShown} of ${HINTS.length}`}
              </Typography>
              {hintsShown > 0 && (
                <ol className={classes.hintList}>
                  {HINTS.slice(0, hintsShown).map((hint, index) => (
                    <li
                      key={index}
                      ref={index === hintsShown - 1 ? latestHint : null}
                      tabIndex={-1}
                    >
                      {hint}
                    </li>
                  ))}
                </ol>
              )}
              {hintsShown < HINTS.length && (
                <Button
                  variant="outlined"
                  color="primary"
                  className={classes.result}
                  onClick={() => setHintsShown(hintsShown + 1)}
                >
                  {hintsShown === 0 ? "Give me a hint" : "Give me another hint"}
                </Button>
              )}
            </div>
          </div>
        </Grid>
      </Grid>
    </Container>
  );
}
