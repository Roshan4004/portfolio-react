// Real exam questions of Instrumentation (IOE), sorted by chapter in Roshan's own question file.
// Dates are exam years and months in the Nepali calendar. Long questions are shortened to their first sentences
export type Question = [text: string, asked: [year: number, month: string][]];
export const years = { from: 2068, to: 2082 };
export const chapters: { no: number; name: string; questions: Question[] }[] = [
  {
    no: 1, name: 'Microprocessor Based Instrumentation System', questions: [
      ['Explain the block diagram of a microprocessor based instrumentation system.', [[2071, 'Shrawan'], [2071, 'Chaitra'], [2076, 'Ashwin']]],
      ['Differentiate between open loop and closed loop microprocessor based instrumentation.', [[2073, 'Shrawan'], [2079, 'Bhadra']]],
      ['Mention the features of Microprocessor Based Instrumentation system.', [[2073, 'Shrawan'], [2076, 'Chaitra']]],
    ],
  },
  {
    no: 2, name: 'Parallel Interfacing', questions: [
      ['Design an interfacing circuit to set up bidirectional data communication in the master-slave format between two 8085A microcomputers.', [[2078, 'Bhadra'], [2079, 'Bhadra']]],
      ['Describe different modes of data transfer of parallel interface.', [[2081, 'Bhadra']]],
      ['Explain the different schemes of parallel data transfer with suitable timing diagram.', [[2074, 'Chaitra']]],
    ],
  },
  {
    no: 3, name: 'Serial Communication and USB', questions: [
      ['What are common USB packet fields? Explain different USB packets.', [[2072, 'Chaitra'], [2073, 'Shrawan'], [2074, 'Chaitra'], [2076, 'Ashwin'], [2078, 'Bhadra'], [2079, 'Bhadra']]],
      ['Define bit rate and baud rate.', [[2068, 'Baishakh'], [2074, 'Ashwin'], [2075, 'Ashwin'], [2078, 'Kartik']]],
      ['Problems connecting two RS232 devices both as DTE. How to solve? Explain with diagram.', [[2071, 'Shrawan'], [2078, 'Kartik'], [2081, 'Baishakh']]],
    ],
  },
  {
    no: 4, name: 'Interfacing ADC/DAC with Microprocessor', questions: [
      ['Explain different types of errors in ADC & DAC.', [[2068, 'Baishakh'], [2068, 'Chaitra'], [2069, 'Chaitra'], [2072, 'Chaitra'], [2074, 'Ashwin'], [2074, 'Chaitra'], [2075, 'Chaitra'], [2076, 'Ashwin']]],
      ['Draw the interfacing circuit to interface 8-bit DAC with microprocessor using 8255A PPI at base address 80H.', [[2071, 'Shrawan'], [2072, 'Chaitra'], [2075, 'Ashwin'], [2079, 'Bhadra'], [2081, 'Bhadra'], [2082, 'Baishakh']]],
      ['Show the interfacing circuit diagram of an 8-bit ADC using status check I/O method.', [[2072, 'Kartik'], [2074, 'Chaitra'], [2075, 'Ashwin'], [2080, 'Baishakh'], [2080, 'Bhadra']]],
    ],
  },
  {
    no: 6, name: 'Grounding and Shielding', questions: [
      ['Describe different types of noise coupling mechanism in brief. How do you check their predominance in the circuit?', [[2068, 'Chaitra'], [2071, 'Chaitra']]],
      ['Explain the different types of filtering mechanisms used to reduce conductive noise coupling.', [[2076, 'Chaitra'], [2081, 'Bhadra']]],
      ['Explain the general rules for a circuit design in terms of grounding and shielding.', [[2080, 'Bhadra']]],
    ],
  },
  {
    no: 7, name: 'Circuit Design', questions: [
      ['What do you mean by reliability in a circuit design? Discuss how reliability can be achieved using fault tolerance methods.', [[2081, 'Bhadra'], [2082, 'Baishakh']]],
      ['What are the different measures of making a fault tolerant electrical circuit?', [[2080, 'Bhadra']]],
      ['Why we need impedance matching in circuit design?', [[2080, 'Bhadra']]],
    ],
  },
];
