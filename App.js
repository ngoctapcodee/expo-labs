import { useState } from 'react';
import {
  Platform,
  Pressable,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Data
const STORY_NODES = {
  0: {
    id: 0,
    title:
      'Your car has blown a tire on a winding mountain road in the middle of nowhere with no cell phone reception. You decide to hitchhike. A rusty pickup truck rumbles to a stop next to you. A man with a wide-brimmed hat opens the passenger door and asks: "Need a ride, traveler?"',
    choice1: 'I’ll hop in. Thanks for the help!',
    choice1Next: 2,
    choice2: 'Better ask him if he’s trustworthy first.',
    choice2Next: 1,
    isEnding: false,
  },
  1: {
    id: 1,
    title: 'He nods slowly, unfazed by the question, and smiles calmly.',
    choice1: 'At least he’s honest. I’ll climb in.',
    choice1Next: 2,
    choice2: 'Wait, I know how to change a tire myself.',
    choice2Next: 3,
    isEnding: false,
  },
  2: {
    id: 2,
    title:
      'As you begin to drive down the misty pass, the driver starts talking about an old map locked inside the glovebox. He asks you to reach over and open it.',
    choice1: 'Open the glovebox and inspect the map.',
    choice1Next: 5,
    choice2: 'Politely decline and ask to be dropped off at the next town.',
    choice2Next: 4,
    isEnding: false,
  },
  3: {
    id: 3,
    title:
      'You wave him off and swap the spare tire in record time under the moonlight. Twenty minutes later, you cruise safely into town with a great story to tell. (Ending 1 of 3)',
    choice1: 'Restart',
    choice1Next: 0,
    choice2: '',
    choice2Next: null,
    isEnding: true,
  },
  4: {
    id: 4,
    title:
      'He respects your caution and pulls up beside a warm roadside diner just past the ridge. You grab a hot coffee and call a tow truck from the landline. (Ending 2 of 3)',
    choice1: 'Restart',
    choice1Next: 0,
    choice2: '',
    choice2Next: null,
    isEnding: true,
  },
  5: {
    id: 5,
    title:
      'Inside the glovebox is a hand-drawn trail map to a hidden observatory overlooking the valley. Together you watch the meteor shower peak at midnight before he drops you off at the village square. (Ending 3 of 3)',
    choice1: 'Restart',
    choice1Next: 0,
    choice2: '',
    choice2Next: null,
    isEnding: true,
  },
};

// Story Logic Hook
function useStory(nodes) {
  const [nodeId, setNodeId] = useState(0);
  const [stepCount, setStepCount] = useState(1);

  const currentNode = nodes[nodeId];

  const restartStory = () => {
    setNodeId(0);
    setStepCount(1);
  };

  const chooseOption = (choiceNumber) => {
    const nextId =
      choiceNumber === 1 ? currentNode.choice1Next : currentNode.choice2Next;

    if (nextId === null || nextId === undefined) return;

    if (currentNode.isEnding) {
      restartStory();
      return;
    }

    setNodeId(nextId);
    setStepCount((prev) => prev + 1);
  };

  return {
    currentNode,
    stepCount,
    chooseOption,
    restartStory,
  };
}

// Root App
export default function App() {
  const { currentNode, stepCount, chooseOption, restartStory } = useStory(STORY_NODES);

  return (
    <View style={styles.app}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Destini</Text>
        <View style={styles.headerRight}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepText}>Chapter {stepCount}</Text>
          </View>
          {stepCount > 1 && (
            <Pressable style={styles.miniRestart} onPress={restartStory}>
              <Text style={styles.miniRestartText}>Restart</Text>
            </Pressable>
          )}
        </View>
      </View>

      <View style={styles.container}>
        <View style={styles.storyCard}>
          {currentNode.isEnding && (
            <View style={styles.endingPill}>
              <Text style={styles.endingPillText}>STORY ENDING</Text>
            </View>
          )}
          <Text style={styles.storyText}>{currentNode.title}</Text>
        </View>

        <View style={styles.choices}>
          <Pressable
            style={({ pressed }) => [styles.choiceBtn, styles.choicePrimary, pressed && styles.pressed]}
            onPress={() => chooseOption(1)}
          >
            <Text style={styles.choiceText}>{currentNode.choice1}</Text>
          </Pressable>

          {!currentNode.isEnding && currentNode.choice2 ? (
            <Pressable
              style={({ pressed }) => [styles.choiceBtn, styles.choiceSecondary, pressed && styles.pressed]}
              onPress={() => chooseOption(2)}
            >
              <Text style={styles.choiceText}>{currentNode.choice2}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const TOP_INSET = Platform.OS === 'android' ? RNStatusBar.currentHeight || 28 : 48;

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#1E1B4B',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: TOP_INSET + 10,
    paddingBottom: 14,
    paddingHorizontal: 20,
    backgroundColor: '#0B1026',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerTitle: {
    color: '#F8FAFC',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stepBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.28)',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  stepText: {
    color: '#C7D2FE',
    fontSize: 13,
    fontWeight: '600',
  },
  miniRestart: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.28)',
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  miniRestartText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
    gap: 20,
  },
  storyCard: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
  },
  endingPill: {
    backgroundColor: 'rgba(244, 63, 94, 0.24)',
    borderWidth: 1,
    borderColor: 'rgba(244, 63, 94, 0.5)',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 999,
    marginBottom: 14,
  },
  endingPillText: {
    color: '#FDA4AF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  storyText: {
    color: '#F8FAFC',
    fontSize: 19,
    lineHeight: 30,
    textAlign: 'center',
  },
  choices: {
    gap: 12,
  },
  choiceBtn: {
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  choicePrimary: {
    backgroundColor: '#E11D48',
  },
  choiceSecondary: {
    backgroundColor: '#2563EB',
  },
  pressed: {
    opacity: 0.85,
  },
  choiceText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
});
