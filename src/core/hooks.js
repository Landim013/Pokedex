import { useDispatch, useSelector } from 'react-redux';
export function useAppDispatch() {
    return useDispatch();
}
export const useAppSelector = useSelector;
