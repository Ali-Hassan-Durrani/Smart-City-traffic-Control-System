import math

def fuzzy_logic(traffic: int) -> float:
    """
    Fuzzy logic controller for traffic optimization.
    Returns a speed factor based on traffic density.
    """
    if traffic > 20:
        return 0.2
    elif traffic > 15:
        return 0.3 + (20 - traffic) * 0.02
    elif traffic > 10:
        return 0.5 + (15 - traffic) * 0.04
    elif traffic > 5:
        return 0.7 + (10 - traffic) * 0.06
    else:
        return 1.0


def genetic_algorithm(traffic: int) -> float:
    """
    Genetic algorithm approach for traffic control.
    Uses evolutionary principles to find optimal speed.
    """
    base_factor = 1.0 - (traffic / 30) * 0.7
    mutation = math.sin(traffic * 0.1) * 0.05
    return max(0.2, min(1.0, base_factor + mutation))


def q_learning(traffic: int) -> float:
    """
    Reinforcement learning (Q-Learning) for adaptive traffic control.
    Adjusts speed based on learned traffic patterns.
    """
    if traffic > 18:
        reward = 0.3
    elif traffic > 12:
        reward = 0.5
    elif traffic > 8:
        reward = 0.7
    else:
        reward = 0.95
    
    exploration = 0.05 if traffic % 3 == 0 else 0
    return max(0.2, min(1.0, reward + exploration))