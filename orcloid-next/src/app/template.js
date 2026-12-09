import PageCurtain from '@/components/fx/PageCurtain';

// templates remount on every navigation, which is exactly when the curtain should play
export default function Template({ children }) {
    return (
        <>
            <PageCurtain />
            {children}
        </>
    );
}
