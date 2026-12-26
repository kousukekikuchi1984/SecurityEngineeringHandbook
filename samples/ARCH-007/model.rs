#[derive(Clone, Copy)]
enum State { Pending, Approved, Cancelled }
#[derive(Clone, Copy)]
enum Action { Approve, Cancel, Send }
use Action::*;
use State::*;

// ここでの送信は一瞬で判定する。再送や通信遅延はモデルの外。
const fn step(state: State, action: Action, stale: bool) -> (State, bool) {
    match (state, action) {
        (Pending, Approve) => (Approved, false),
        (Approved, Cancel) => (Cancelled, false),
        (Approved, Send) => (state, true),
        (Cancelled, Send) => (state, stale),
        _ => (state, false),
    }
}

// 一行が一状態。各列は承認、取り消し、送信の順。
const _: () = {
    let states = [Pending, Approved, Cancelled];
    let actions = [Approve, Cancel, Send];
    let expected = [[false; 3], [false, false, true], [false; 3]];
    let mut i = 0;
    while i < states.len() {
        let mut j = 0;
        while j < actions.len() {
            assert!(step(states[i], actions[j], false).1 == expected[i][j]);
            j += 1;
        }
        i += 1;
    }
    let approved = step(Pending, Approve, false).0;
    let cancelled = step(approved, Cancel, false).0;
    assert!(matches!(cancelled, Cancelled));
    assert!(!step(cancelled, Send, false).1);
    assert!(step(cancelled, Send, true).1);
};

// 一申請に一つの配送枠を持つ。送信と枠の消費は同じ遷移で起こる。
const fn explore(state: State, used: bool, remaining: usize, consume: bool) -> bool {
    if remaining == 0 {
        return true;
    }
    let actions = [Approve, Cancel, Send];
    let mut i = 0;
    while i < actions.len() {
        let (next, allowed) = step(state, actions[i], false);
        let sent = allowed && !(consume && used);
        if sent && (used || !matches!(state, Approved)) {
            return false;
        }
        if !explore(next, used || sent, remaining - 1, consume) {
            return false;
        }
        i += 1;
    }
    true
}

const _: () = {
    assert!(explore(Pending, false, 5, true));
    assert!(!explore(Pending, false, 5, false));
};
